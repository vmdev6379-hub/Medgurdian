   # MedGuardian - Disease Prediction System

A full-stack disease prediction application with React frontend and Flask backend.

## Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## Backend Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Ensure model files exist:**
   The following files should be in the `model/` directory:
   - `disease_model.pkl` - Trained ML model
   - `label_encoder.pkl` - Label encoder for diseases
   - `symptom_columns.pkl` - List of symptoms

   If these don't exist, run:
   ```bash
   python train_model.py
   ```

3. **Run the Flask backend:**
   ```bash
   python app.py
   ```
   
   The backend will run on `http://localhost:5000`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies:**
   ```bash
   npm install
   ```

3. **Run the React development server:**
   ```bash
   npm start
   ```
   
   The frontend will run on `http://localhost:3000`

## Development Mode

For development, run both servers simultaneously:

**Terminal 1 (Backend):**
```bash
python app.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

## Production Deployment

1. **Build the React app:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Run the Flask server:**
   ```bash
   python app.py
   ```
   
   The Flask server will serve the built React app from the `frontend/build` directory.

## API Endpoints

- `POST /login` - User login (requires: username, password, location)
- `POST /register` - User registration (requires: username, password, location)
- `GET /api/symptoms` - Get list of available symptoms
- `POST /predict` - Predict disease based on symptoms (requires: symptoms array)

## Project Structure

```
Medguarin/
├── app.py                 # Flask backend
├── requirements.txt      # Python dependencies
├── train_model.py        # Model training script
├── model/                # ML model files
├── utils/                # Utility modules
│   ├── predictor.py      # Disease prediction logic
│   └── doctors.py        # Doctor-specialist mapping
├── frontend/             # React frontend
│   ├── package.json      # Node dependencies
│   ├── public/           # Static assets
│   └── src/              # React source code
│       ├── App.js        # Main app component
│       ├── index.js      # Entry point
│       └── components/   # React components
│           ├── Login.js
│           ├── Register.js
│           ├── Dashboard.js
│           └── Result.js
└── flask_session/        # Session storage (auto-created)
```

## Features

- User authentication (login/register)
- Symptom-based disease prediction
- Specialist recommendation
- Google Maps integration for nearby doctors
- Responsive UI with Bootstrap
- Session management

## Troubleshooting

**CORS errors:** Ensure Flask backend is running and CORS is configured correctly in `app.py`.

**Session issues:** Check that the `flask_session` directory exists and is writable.

**Model loading errors:** Ensure all model files exist in the `model/` directory.

**Frontend build errors:** Delete `node_modules` and `package-lock.json`, then run `npm install` again.
