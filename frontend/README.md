# MedGuardian Frontend

This is the React frontend for the MedGuardian disease prediction system.

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm start
```

The app will run on [http://localhost:3000](http://localhost:3000).

## Build for Production

Build the app for production:
```bash
npm run build
```

The build files will be in the `build/` directory.

## Backend Setup

Make sure the Flask backend is running on port 5000. The React app is configured to proxy API requests to the backend.

## API Endpoints

- `POST /login` - User login
- `POST /register` - User registration
- `GET /api/symptoms` - Get list of symptoms
- `POST /predict` - Predict disease based on symptoms
