from flask import *
from flask_cors import CORS
from flask_session import Session
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import joblib
import os

from database.training_data import get_symptom_names
from utils.predictor import predict_disease
from utils.doctors import doctor_mapping

# Check if we're in development or production mode
BUILD_DIR = os.path.join(os.path.dirname(__file__), 'frontend', 'build')
if os.path.exists(BUILD_DIR):
    app = Flask(__name__, static_folder=BUILD_DIR, static_url_path='/')
else:
    app = Flask(__name__)

# Configure session
app.config['SESSION_TYPE'] = 'filesystem'
app.config['SECRET_KEY'] = "medguardian"
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_FILE_DIR'] = os.path.join(os.path.dirname(__file__), 'flask_session')

# Database configuration
db_path = os.path.join(os.path.dirname(__file__), 'users.db')
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Create session directory if it doesn't exist
if not os.path.exists(app.config['SESSION_FILE_DIR']):
    os.makedirs(app.config['SESSION_FILE_DIR'])

Session(app)
db = SQLAlchemy(app)

# Configure CORS - allow both development (localhost:3000) and production (localhost:5000)
CORS(app, supports_credentials=True, origins=['http://localhost:3000', 'http://localhost:5000'])

# User Model
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=True)
    password_hash = db.Column(db.String(120), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer, nullable=True)
    weight = db.Column(db.Float, nullable=True)
    height = db.Column(db.Float, nullable=True)
    phone = db.Column(db.String(20), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'location': self.location,
            'age': self.age,
            'weight': self.weight,
            'height': self.height,
            'phone': self.phone
        }

# Symptom Model
class Symptom(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name
        }

def load_symptoms_from_sql():
    try:
        symptom_columns = get_symptom_names()
        if not symptom_columns:
            raise FileNotFoundError(
                "Training database is empty. Run: python database/import_training.py"
            )

        Symptom.query.delete()

        for symptom_name in symptom_columns:
            if not Symptom.query.filter_by(name=symptom_name).first():
                db.session.add(Symptom(name=symptom_name))

        db.session.commit()
        print(f"Loaded {len(symptom_columns)} symptoms from training database")
        return symptom_columns
    except Exception as e:
        print(f"Error loading symptoms from SQL: {e}")
        return []

# Load symptoms from pickle as fallback for prediction
try:
    symptoms = joblib.load("model/symptom_columns.pkl")
except:
    symptoms = []

# API Routes
@app.route("/api/symptoms")
def get_symptoms():
    symptoms_list = Symptom.query.all()
    return jsonify([symptom.name for symptom in symptoms_list])

@app.route("/login", methods=["POST"])
def user_login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    location = data.get("location")

    # Verify user credentials
    user = User.query.filter_by(username=username).first()
    
    if user and user.check_password(password):
        session["username"] = username
        session["location"] = location
        session["user_id"] = user.id
        return jsonify({"success": True, "message": "Login successful"})
    else:
        return jsonify({"success": False, "message": "Invalid username or password"}), 401

@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()
        print(f"Registration data received: {data}")
        
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        confirm_password = data.get("confirm_password")
        location = data.get("location")

        print(f"Fields - Username: {username}, Email: {email}, Location: {location}")

        # Validate passwords match
        if password != confirm_password:
            return jsonify({"success": False, "message": "Passwords do not match"}), 400

        # Check if user already exists
        if User.query.filter_by(username=username).first():
            return jsonify({"success": False, "message": "Username already exists"}), 400

        if email and User.query.filter_by(email=email).first():
            return jsonify({"success": False, "message": "Email already exists"}), 400

        # Create new user
        new_user = User(username=username, email=email, location=location)
        new_user.set_password(password)
        
        db.session.add(new_user)
        db.session.commit()
        print("Registration successful")
        return jsonify({"success": True, "message": "Registration successful"})
    except Exception as e:
        db.session.rollback()
        error_msg = f"Registration failed: {str(e)}"
        print(f"ERROR: {error_msg}")
        return jsonify({"success": False, "message": error_msg}), 500

@app.route("/api/user/profile", methods=["GET", "PUT"])
def user_profile():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"success": False, "message": "Not logged in"}), 401

    user = User.query.get(user_id)
    if not user:
        return jsonify({"success": False, "message": "User not found"}), 404

    if request.method == "GET":
        return jsonify({"success": True, "user": user.to_dict()})

    if request.method == "PUT":
        data = request.get_json()
        user.age = data.get("age", user.age)
        user.weight = data.get("weight", user.weight)
        user.height = data.get("height", user.height)
        user.phone = data.get("phone", user.phone)
        user.email = data.get("email", user.email)
        
        try:
            db.session.commit()
            return jsonify({"success": True, "message": "Profile updated", "user": user.to_dict()})
        except Exception as e:
            db.session.rollback()
            return jsonify({"success": False, "message": "Update failed"}), 500

@app.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"success": True, "message": "Logged out successfully"})

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    selected_symptoms = data.get("symptoms", [])

    disease = predict_disease(selected_symptoms)

    specialist = doctor_mapping.get(
        disease,
        "General Physician"
    )

    city = session.get("location", "Thanjavur")

    return jsonify({
        "disease": disease,
        "specialist": specialist,
        "city": city
    })

# Serve React App (only in production when build exists)
if os.path.exists(BUILD_DIR):
    @app.route('/')
    def serve():
        return send_from_directory(app.static_folder, 'index.html')

    @app.route('/<path:path>')
    def serve_static(path):
        # Try to serve the file from the static folder
        file_path = os.path.join(app.static_folder, path)
        if os.path.isfile(file_path):
            return send_from_directory(app.static_folder, path)
        # If it's a React Router path, return index.html
        return send_from_directory(app.static_folder, 'index.html')

# Create database tables
with app.app_context():
    # Drop all tables and recreate to ensure new schema
    db.drop_all()
    db.create_all()
    print("Database recreated with new schema")
    
    load_symptoms_from_sql()

if __name__ == "__main__":
    app.run(debug=True, port=5000)