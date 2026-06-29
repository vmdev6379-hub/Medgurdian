import os

import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

from database.training_data import load_training_dataframe

df = load_training_dataframe()

encoder = LabelEncoder()
df["target"] = encoder.fit_transform(df["prognosis"])

X = df.drop(["prognosis", "target"], axis=1)
y = df["target"]

model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X, y)

os.makedirs("model", exist_ok=True)

joblib.dump(model, "model/disease_model.pkl")
joblib.dump(encoder, "model/label_encoder.pkl")
joblib.dump(list(X.columns), "model/symptom_columns.pkl")

print(f"Trained model on {len(df)} cases with {len(X.columns)} symptoms")
