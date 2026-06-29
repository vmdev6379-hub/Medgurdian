-- MedGuardian training database schema

CREATE TABLE IF NOT EXISTS symptoms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS training_cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prognosis TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS case_symptoms (
    case_id INTEGER NOT NULL,
    symptom_id INTEGER NOT NULL,
    PRIMARY KEY (case_id, symptom_id),
    FOREIGN KEY (case_id) REFERENCES training_cases(id) ON DELETE CASCADE,
    FOREIGN KEY (symptom_id) REFERENCES symptoms(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_training_cases_prognosis ON training_cases(prognosis);
CREATE INDEX IF NOT EXISTS idx_case_symptoms_symptom ON case_symptoms(symptom_id);
