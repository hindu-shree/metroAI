import sqlite3
import os
import json
import shutil
import tempfile
from datetime import datetime

# Vercel Serverless environment support:
# Vercel functions have a read-only root filesystem except temp directory (/tmp).
# When running on Vercel, copy the seeded metro_ai.db to temp dir so read/write works seamlessly.
IS_VERCEL = os.environ.get("VERCEL") == "1"

if IS_VERCEL:
    TMP_DIR = tempfile.gettempdir()
    TMP_DB = os.path.join(TMP_DIR, "metro_ai.db")
    ORIGINAL_DB = os.path.join(os.path.dirname(__file__), "metro_ai.db")
    if not os.path.exists(TMP_DB) and os.path.exists(ORIGINAL_DB):
        try:
            shutil.copy2(ORIGINAL_DB, TMP_DB)
        except Exception as e:
            print("Vercel DB copy notice:", e)
    DB_FILE = TMP_DB if os.path.exists(TMP_DB) else ORIGINAL_DB
else:
    DB_FILE = os.path.join(os.path.dirname(__file__), "metro_ai.db")

def get_db_connection():
    conn = sqlite3.connect(DB_FILE, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        department TEXT NOT NULL,
        role TEXT DEFAULT 'Operator',
        language_pref TEXT DEFAULT 'en',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        filename TEXT NOT NULL,
        file_path TEXT NOT NULL,
        file_type TEXT NOT NULL,
        department TEXT NOT NULL,
        category TEXT NOT NULL,
        version TEXT DEFAULT '1.0',
        page_count INTEGER DEFAULT 1,
        word_count INTEGER DEFAULT 0,
        file_size INTEGER DEFAULT 0,
        status TEXT DEFAULT 'processed',
        uploaded_by TEXT DEFAULT 'System',
        upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        raw_text TEXT,
        file_hash TEXT,
        language TEXT DEFAULT 'en',
        ocr_applied INTEGER DEFAULT 0,
        error_message TEXT DEFAULT NULL
    )
    """)

    # Non-destructive schema migrations for existing databases
    cursor.execute("PRAGMA table_info(documents)")
    existing_doc_cols = [row[1] for row in cursor.fetchall()]
    migration_cols = [
        ("file_hash", "TEXT"),
        ("language", "TEXT DEFAULT 'en'"),
        ("ocr_applied", "INTEGER DEFAULT 0"),
        ("error_message", "TEXT DEFAULT NULL")
    ]
    for col_name, col_def in migration_cols:
        if col_name not in existing_doc_cols:
            cursor.execute(f"ALTER TABLE documents ADD COLUMN {col_name} {col_def}")

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS document_chunks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        document_id INTEGER NOT NULL,
        chunk_index INTEGER NOT NULL,
        page_number INTEGER DEFAULT 1,
        section_title TEXT DEFAULT 'General',
        text_content TEXT NOT NULL,
        FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE CASCADE
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS summaries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        document_id INTEGER UNIQUE NOT NULL,
        short_summary TEXT NOT NULL,
        detailed_summary TEXT NOT NULL,
        key_points TEXT NOT NULL,
        keywords TEXT NOT NULL,
        action_items TEXT NOT NULL,
        important_dates TEXT NOT NULL,
        dept_safety_summary TEXT,
        dept_engineering_summary TEXT,
        dept_operations_summary TEXT,
        dept_management_summary TEXT,
        source_references TEXT NOT NULL,
        equipment_ids TEXT DEFAULT '[]',
        responsible_persons TEXT DEFAULT '[]',
        generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE CASCADE
    )
    """)

    # Non-destructive schema migration for summaries
    cursor.execute("PRAGMA table_info(summaries)")
    existing_sum_cols = [row[1] for row in cursor.fetchall()]
    for col_name, col_def in [("equipment_ids", "TEXT DEFAULT '[]'"), ("responsible_persons", "TEXT DEFAULT '[]'")]:
        if col_name not in existing_sum_cols:
            cursor.execute(f"ALTER TABLE summaries ADD COLUMN {col_name} {col_def}")

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS document_memory (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        incident_title TEXT NOT NULL,
        incident_date TEXT NOT NULL,
        equipment_involved TEXT NOT NULL,
        root_cause TEXT NOT NULL,
        resolution TEXT NOT NULL,
        related_doc_ids TEXT NOT NULL,
        sop_doc_id INTEGER,
        maintenance_doc_id INTEGER,
        incident_doc_id INTEGER,
        operational_insight TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS conflicts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        doc1_id INTEGER NOT NULL,
        doc2_id INTEGER NOT NULL,
        doc1_version TEXT DEFAULT '1.0',
        doc2_version TEXT DEFAULT '2.0',
        conflict_type TEXT NOT NULL,
        doc1_text TEXT NOT NULL,
        doc2_text TEXT NOT NULL,
        conflict_description TEXT NOT NULL,
        status TEXT DEFAULT 'pending_human_verification',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS hidden_knowledge (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pattern_title TEXT NOT NULL,
        recurrence_count INTEGER DEFAULT 1,
        equipment TEXT NOT NULL,
        stations_involved TEXT NOT NULL,
        discovery_insight TEXT NOT NULL,
        risk_level TEXT DEFAULT 'Medium',
        supporting_doc_ids TEXT NOT NULL,
        recommended_prevention TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        alert_type TEXT NOT NULL,
        severity TEXT NOT NULL,
        department TEXT NOT NULL,
        due_date TEXT NOT NULL,
        related_doc_id INTEGER,
        is_read INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS chat_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        language TEXT DEFAULT 'en',
        source_refs TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS shift_handovers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        shift_title TEXT NOT NULL,
        department TEXT NOT NULL,
        outgoing_officer TEXT NOT NULL,
        incoming_officer TEXT NOT NULL,
        briefing_markdown TEXT NOT NULL,
        briefing_json TEXT NOT NULL,
        generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully.")
