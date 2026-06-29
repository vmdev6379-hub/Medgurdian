"""Import Training.csv into database/training.db."""

import os
import sqlite3
import sys

import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
CSV_PATH = os.path.join(PROJECT_DIR, "Training.csv")
TRAINING_DB = os.path.join(BASE_DIR, "training.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "schema.sql")


def import_training_data(csv_path=CSV_PATH, db_path=TRAINING_DB):
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Training CSV not found: {csv_path}")

    df = pd.read_csv(csv_path)
    df = df.drop(columns=[col for col in df.columns if col.startswith("Unnamed")], errors="ignore")

    if "prognosis" not in df.columns:
        raise ValueError("Training CSV must include a prognosis column")

    symptom_columns = [col for col in df.columns if col != "prognosis"]

    if os.path.exists(db_path):
        os.remove(db_path)

    conn = sqlite3.connect(db_path)
    with open(SCHEMA_PATH, encoding="utf-8") as schema_file:
        conn.executescript(schema_file.read())

    symptom_id_by_name = {}
    for symptom_name in symptom_columns:
        cursor = conn.execute(
            "INSERT INTO symptoms (name) VALUES (?)",
            (symptom_name,),
        )
        symptom_id_by_name[symptom_name] = cursor.lastrowid

    for _, row in df.iterrows():
        cursor = conn.execute(
            "INSERT INTO training_cases (prognosis) VALUES (?)",
            (row["prognosis"],),
        )
        case_id = cursor.lastrowid

        for symptom_name in symptom_columns:
            if int(row[symptom_name]) == 1:
                conn.execute(
                    "INSERT INTO case_symptoms (case_id, symptom_id) VALUES (?, ?)",
                    (case_id, symptom_id_by_name[symptom_name]),
                )

    conn.commit()
    conn.close()

    print(f"Imported {len(df)} training cases")
    print(f"Imported {len(symptom_columns)} symptoms")
    print(f"Saved to {db_path}")


if __name__ == "__main__":
    csv_path = sys.argv[1] if len(sys.argv) > 1 else CSV_PATH
    db_path = sys.argv[2] if len(sys.argv) > 2 else TRAINING_DB
    import_training_data(csv_path, db_path)
