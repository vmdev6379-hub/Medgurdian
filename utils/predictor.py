import os
import joblib
import numpy as np

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(BASE_DIR, "model", "disease_model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "model", "label_encoder.pkl")
SYMPTOM_PATH = os.path.join(BASE_DIR, "model", "symptom_columns.pkl")

model = joblib.load(MODEL_PATH)
encoder = joblib.load(ENCODER_PATH)
symptoms_list = joblib.load(SYMPTOM_PATH)

def predict_disease(selected_symptoms):

    input_data = np.zeros(len(symptoms_list))

    for symptom in selected_symptoms:

        if symptom in symptoms_list:

            index = symptoms_list.index(symptom)
            input_data[index] = 1

    prediction = model.predict([input_data])

    disease = encoder.inverse_transform(prediction)

    return disease[0]