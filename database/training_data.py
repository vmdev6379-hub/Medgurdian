import os
import sqlite3

import numpy as np
import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TRAINING_DB = os.path.join(BASE_DIR, "training.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "schema.sql")


def get_connection():
    return sqlite3.connect(TRAINING_DB)


def init_schema(conn=None):
    close_conn = conn is None
    if conn is None:
        conn = get_connection()
    with open(SCHEMA_PATH, encoding="utf-8") as schema_file:
        conn.executescript(schema_file.read())
    conn.commit()
    if close_conn:
        conn.close()


def get_symptom_names():
    conn = get_connection()
    try:
        rows = conn.execute("SELECT name FROM symptoms ORDER BY id").fetchall()
        if not rows:
            return []
        return [row[0] for row in rows]
    finally:
        conn.close()


def load_training_dataframe():
    conn = get_connection()
    try:
        symptoms_df = pd.read_sql("SELECT id, name FROM symptoms ORDER BY id", conn)
        cases_df = pd.read_sql("SELECT id, prognosis FROM training_cases ORDER BY id", conn)
        case_symptoms_df = pd.read_sql(
            "SELECT case_id, symptom_id FROM case_symptoms", conn
        )

        if cases_df.empty or symptoms_df.empty:
            raise FileNotFoundError(
                "Training database is empty. Run: python database/import_training.py"
            )

        symptom_names = symptoms_df["name"].tolist()
        symptom_id_to_index = {
            int(row.id): idx for idx, row in symptoms_df.iterrows()
        }
        case_id_to_index = {int(row.id): idx for idx, row in cases_df.iterrows()}

        matrix = np.zeros((len(cases_df), len(symptom_names)), dtype=int)
        for _, row in case_symptoms_df.iterrows():
            case_idx = case_id_to_index.get(int(row.case_id))
            symptom_idx = symptom_id_to_index.get(int(row.symptom_id))
            if case_idx is not None and symptom_idx is not None:
                matrix[case_idx, symptom_idx] = 1

        df = pd.DataFrame(matrix, columns=symptom_names)
        df["prognosis"] = cases_df["prognosis"].values
        return df
    finally:
        conn.close()
