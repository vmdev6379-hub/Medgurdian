# MedGuardian 🏥

A disease prediction system that uses machine learning to predict potential diseases based on user symptoms. The application provides personalized recommendations for specialists and nearby doctors.

## Features

- **Disease Prediction**: AI-powered disease prediction based on selected symptoms
- **User Authentication**: Secure login and registration system
- **Profile Management**: Users can manage their personal information
- **Specialist Recommendations**: Get recommended specialists based on predicted diseases
- **Location-based Doctor Search**: Find nearby doctors using Google Maps integration
- **Modern UI**: Professional blue/black themed interface with responsive design

## Technologies Used

### Backend
- **Python 3.x**
- **Flask**: Web framework
- **Flask-CORS**: Cross-origin resource sharing
- **Flask-Session**: Session management
- **SQLAlchemy**: ORM for database operations
- **scikit-learn**: Machine learning library for disease prediction
- **pandas**: Data manipulation and analysis
- **joblib**: Model serialization
- **Werkzeug**: Password hashing

### Frontend
- **React**: JavaScript library for building user interfaces
- **React Router**: Client-side routing
- **Axios**: HTTP client for API requests
- **Bootstrap**: CSS framework (partially used)

## Project Structure

```
MedGuardian/
├── app.py                      # Flask backend application
├── model/                      # Machine learning models
│   ├── disease_model.pkl       # Trained disease prediction model
│   └── symptom_columns.pkl     # Symptom column names
├── Training.csv                # Training data for the model
├── users.db                    # SQLite database (created on first run)
├── frontend/                   # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Result.js
│   │   │   └── Profile.js
│   │   ├── api.js              # API configuration
│   │   ├── App.js              # Main React component
│   │   └── index.css           # Global styles
│   └── package.json
├── requirements.txt            # Python dependencies
└── README.md                   # This file
```

## Installation

### Prerequisites
- Python 3.7 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MedGuardian
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Ensure the model files exist**
   - Make sure `model/disease_model.pkl` and `model/symptom_columns.pkl` are present
   - Ensure `Training.csv` is in the root directory

4. **Run the Flask backend**
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

## Usage

1. **Register an Account**
   - Navigate to the registration page
   - Fill in your username, email, password, and location
   - Click "Create Account"

2. **Login**
   - Enter your username, password, and location
   - Click "Sign In"

3. **Predict Disease**
   - On the dashboard, select your symptoms from the grid
   - Use the search bar to filter symptoms
   - Click "Predict Disease" to get results

4. **View Results**
   - See the predicted disease and recommended specialist
   - View nearby doctors on the integrated map
   - Navigate back to dashboard or view your profile

5. **Manage Profile**
   - Update your personal information
   - Modify email, age, weight, height, and phone number
   - Save changes to update your profile

## API Endpoints

### Authentication
- `POST /register` - Register a new user
- `POST /login` - Login user
- `POST /logout` - Logout user

### User Data
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Disease Prediction
- `GET /api/symptoms` - Get list of available symptoms
- `POST /predict` - Predict disease based on symptoms

## Database Schema

### User Table
- `id`: Primary key
- `username`: Unique username
- `email`: User email (optional)
- `password_hash`: Hashed password
- `location`: User location
- `age`: User age (optional)
- `weight`: User weight in kg (optional)
- `height`: User height in cm (optional)
- `phone`: User phone number (optional)
- `created_at`: Account creation timestamp

### Symptom Table
- `id`: Primary key
- `name`: Symptom name

## UI Design

The application features a modern blue/black color scheme with:
- Dark background (#0a0e27)
- Card-based layout with subtle borders
- Grid-based symptom selection
- Responsive design for all screen sizes
- Consistent navigation across all pages

## Security Features

- Password hashing using Werkzeug
- Session-based authentication
- CORS enabled for frontend-backend communication
- Input validation on forms

## Troubleshooting

### Backend Issues
- **Database not found**: The database is automatically created on first run
- **Model not found**: Ensure `model/disease_model.pkl` and `model/symptom_columns.pkl` exist
- **Port already in use**: Change the port in `app.py` or stop the conflicting process

### Frontend Issues
- **API connection errors**: Ensure the backend is running on port 5000
- **Build errors**: Clear `node_modules` and reinstall dependencies
- **CORS errors**: Check that Flask-CORS is properly configured

## Future Enhancements

- [ ] Add more disease prediction models
- [ ] Implement email verification
- [ ] Add password reset functionality
- [ ] Include medical history tracking
- [ ] Add appointment booking system
- [ ] Implement multi-language support

## License

This project is for educational purposes.

## Contact

For questions or issues, please open an issue on the repository.
