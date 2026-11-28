import os
import json
import shutil
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, EmailStr

from database import get_db_connection, init_db
from auth import hash_password, verify_password, create_access_token, get_current_user
from parser import (
    extract_text_from_file,
    chunk_document,
    compute_file_hash,
    detect_language,
    detect_category,
    check_ocr_availability
)
from nlp_engine import generate_document_summary, ask_ai_rag, smart_search
from seed_data import seed_database

import tempfile

IS_VERCEL = os.environ.get("VERCEL") == "1"
if IS_VERCEL:
    UPLOAD_DIR = os.path.join(tempfile.gettempdir(), "metro_uploads")
else:
    UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

app = FastAPI(
    title="Metro Operations AI Knowledge & Summarization Platform",
    description="Intelligent Document Summarization and Operational Knowledge Retrieval for Metro Rail",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup hook to initialize and seed database
@app.on_event("startup")
def on_startup():
    init_db()
    seed_database()

# Pydantic Schemas
class RegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str
    confirm_password: str
    department: str

class LoginRequest(BaseModel):
    email: str
    password: str

class ForgotPasswordRequest(BaseModel):
    email: str

class ProfileUpdateRequest(BaseModel):
    full_name: str
    department: str
    language_pref: str

class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str

class AskAIRequest(BaseModel):
    question: str
    language: Optional[str] = "en"
    document_id: Optional[int] = None

class ConflictResolutionRequest(BaseModel):
    status: str
    notes: Optional[str] = None

class ShiftHandoverRequest(BaseModel):
    shift_name: Optional[str] = "Morning to Afternoon Handover (06:00-14:00 -> 14:00-22:00)"
    department: Optional[str] = "Operations"
    outgoing_officer: Optional[str] = "Station Controller"
    incoming_officer: Optional[str] = "Relief Station Controller"
    station_sector: Optional[str] = "Sector 1 & 2 Mainline Corridor"
    additional_notes: Optional[str] = None

# ================= AUTH ENDPOINTS =================

@app.post("/api/auth/register")
def register(req: RegisterRequest):
    if not req.email or not req.password or not req.full_name:
        raise HTTPException(status_code=400, detail="All fields are required")
    if req.password != req.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")
    if len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")

    conn = get_db_connection()
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (req.email.lower().strip(),)).fetchone()
    if existing:
        conn.close()
        raise HTTPException(status_code=400, detail="Email is already registered")

    pwd_hash = hash_password(req.password)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO users (email, full_name, password_hash, department, role, language_pref)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (req.email.lower().strip(), req.full_name.strip(), pwd_hash, req.department, "Station Controller", "en"))
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()

    token = create_access_token({"sub": user_id, "email": req.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": req.email,
            "full_name": req.full_name,
            "department": req.department,
            "role": "Station Controller",
            "language_pref": "en"
        }
    }

@app.post("/api/auth/login")
def login(req: LoginRequest):
    conn = get_db_connection()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (req.email.lower().strip(),)).fetchone()
    conn.close()

    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user["id"], "email": user["email"]})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "department": user["department"],
            "role": user["role"],
            "language_pref": user["language_pref"]
        }
    }

@app.post("/api/auth/forgot-password")
def forgot_password(req: ForgotPasswordRequest):
    conn = get_db_connection()
    user = conn.execute("SELECT id FROM users WHERE email = ?", (req.email.lower().strip(),)).fetchone()
    conn.close()
    if not user:
        # Don't leak existence, return safe message
        return {"message": "If that email is registered, password recovery instructions have been dispatched to your official metro address."}
    return {"message": "Password recovery instructions have been dispatched to your official metro address."}

@app.get("/api/auth/me")
def get_me(user: dict = Depends(get_current_user)):
    return {"user": user}

@app.put("/api/auth/profile")
def update_profile(req: ProfileUpdateRequest, user: dict = Depends(get_current_user)):
    conn = get_db_connection()
    conn.execute("""
        UPDATE users SET full_name = ?, department = ?, language_pref = ? WHERE id = ?
    """, (req.full_name, req.department, req.language_pref, user["id"]))
    conn.commit()
    conn.close()
    return {"message": "Profile updated successfully", "user": {**user, **req.dict()}}

@app.put("/api/auth/password")
def change_password(req: PasswordChangeRequest, user: dict = Depends(get_current_user)):
    conn = get_db_connection()
    user_record = conn.execute("SELECT password_hash FROM users WHERE id = ?", (user["id"],)).fetchone()
    if not user_record or not verify_password(req.current_password, user_record["password_hash"]):
        conn.close()
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    
    new_hash = hash_password(req.new_password)
    conn.execute("UPDATE users SET password_hash = ? WHERE id = ?", (new_hash, user["id"]))
    conn.commit()
    conn.close()
    return {"message": "Password updated successfully"}

# ================= DASHBOARD ENDPOINTS =================

@app.get("/api/dashboard/stats")
def get_dashboard_stats():
    conn = get_db_connection()
    
    total_docs = conn.execute("SELECT COUNT(*) as count FROM documents").fetchone()["count"]
    processed_docs = conn.execute("SELECT COUNT(*) as count FROM documents WHERE status = 'processed'").fetchone()["count"]
    pending_docs = conn.execute("SELECT COUNT(*) as count FROM documents WHERE status = 'processing'").fetchone()["count"]
    active_alerts = conn.execute("SELECT COUNT(*) as count FROM alerts WHERE is_read = 0").fetchone()["count"]
    conflicts_count = conn.execute("SELECT COUNT(*) as count FROM conflicts WHERE status = 'pending_human_verification'").fetchone()["count"]

    recent_uploads = [
        dict(r) for r in conn.execute(
            "SELECT id, title, filename, department, category, version, upload_date FROM documents ORDER BY upload_date DESC LIMIT 5"
        ).fetchall()
    ]

    dept_rows = conn.execute("SELECT department, COUNT(*) as count FROM documents GROUP BY department").fetchall()
    dept_distribution = {r["department"]: r["count"] for r in dept_rows}

    recent_activities = [
        {"id": 1, "action": "AI Summarization Generated", "target": "SOP-SAF-014 Tunnel Evacuation", "time": "12 minutes ago", "type": "ai"},
        {"id": 2, "action": "Conflict Detected", "target": "SOP-OPS-109 vs CIRC-OPS-2024-V2 (Tunnel Speed Limit)", "time": "45 minutes ago", "type": "alert"},
        {"id": 3, "action": "Knowledge Graph Updated", "target": "12 New Operational Nodes Linked", "time": "2 hours ago", "type": "graph"},
        {"id": 4, "action": "Statutory Compliance Audit Reminder", "target": "CMRS Annual Inspection (15 Dec 2026)", "time": "4 hours ago", "type": "compliance"},
        {"id": 5, "action": "Document Memory Indexed", "target": "Escalator Shear Pin Incident ESC-CJ-03", "time": "1 day ago", "type": "memory"}
    ]

    conn.close()

    return {
        "total_documents": total_docs,
        "processed_documents": processed_docs,
        "pending_documents": pending_docs,
        "active_alerts": active_alerts,
        "conflicts_count": conflicts_count,
        "recent_uploads": recent_uploads,
        "department_distribution": dept_distribution,
        "recent_activities": recent_activities
    }

# ================= DOCUMENT MANAGEMENT =================

ALLOWED_EXTENSIONS = ["pdf", "docx", "doc", "txt", "xlsx", "xls", "csv", "eml"]

def process_single_document_file(
    file_bytes: bytes,
    filename: str,
    department: str = "Operations",
    category: Optional[str] = None,
    version: str = "1.0",
    title: Optional[str] = None,
    uploaded_by: str = "Station Controller"
) -> Dict[str, Any]:
    ext = filename.split(".")[-1].lower() if "." in filename else "txt"
    if ext not in ALLOWED_EXTENSIONS:
        return {
            "filename": filename,
            "status": "failed",
            "error": f"Unsupported format '.{ext}'. Supported: PDF, DOCX, TXT, XLSX, CSV, EML."
        }

    # Save file
    saved_path = os.path.join(UPLOAD_DIR, filename)
    with open(saved_path, "wb") as buffer:
        buffer.write(file_bytes)

    file_size = len(file_bytes)
    file_hash = compute_file_hash(saved_path)

    conn = get_db_connection()
    cursor = conn.cursor()

    # Check for duplicate by SHA-256 hash
    existing_dup = conn.execute(
        "SELECT id, title, filename, upload_date FROM documents WHERE file_hash = ?", (file_hash,)
    ).fetchone()

    if existing_dup:
        conn.close()
        return {
            "filename": filename,
            "status": "duplicate",
            "message": f"Duplicate document: Exactly matches '{existing_dup['title']}' ({existing_dup['filename']}) uploaded on {existing_dup['upload_date']}.",
            "existing_id": existing_dup["id"],
            "title": existing_dup["title"]
        }

    # Parse file
    parsed = extract_text_from_file(saved_path, ext)
    full_text = parsed["full_text"]
    page_count = parsed["page_count"]
    word_count = parsed["word_count"]
    detected_lang = parsed["language"]
    proc_status = parsed["status"]
    err_msg = parsed["error_message"]
    ocr_applied = 1 if parsed.get("ocr_applied") else 0

    doc_title = title.strip() if (title and title.strip()) else filename.rsplit(".", 1)[0].replace("_", " ")
    
    # Auto-detect category if not specified or "All"
    resolved_category = category if (category and category != "All") else detect_category(filename, full_text, "SOP")

    # Insert Document record
    cursor.execute("""
        INSERT INTO documents (
            title, filename, file_path, file_type, department, category,
            version, page_count, word_count, file_size, status, uploaded_by,
            raw_text, file_hash, language, ocr_applied, error_message
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        doc_title, filename, saved_path, ext, department, resolved_category,
        version, page_count, word_count, file_size, proc_status, uploaded_by,
        full_text, file_hash, detected_lang, ocr_applied, err_msg
    ))
    doc_id = cursor.lastrowid

    summary_data = None

    # Handle processing status
    if proc_status == "processed":
        # Chunk document
        chunks = chunk_document(parsed["pages"], target_chunk_size=250)
        for c in chunks:
            cursor.execute("""
                INSERT INTO document_chunks (
                    document_id, chunk_index, page_number, section_title, text_content
                ) VALUES (?, ?, ?, ?, ?)
            """, (doc_id, c["chunk_index"], c["page_number"], c["section_title"], c["text_content"]))

        # Generate genuine extractive summary
        summary_data = generate_document_summary(doc_title, full_text, chunks, department)
        cursor.execute("""
            INSERT INTO summaries (
                document_id, short_summary, detailed_summary, key_points,
                keywords, action_items, important_dates, equipment_ids, responsible_persons,
                dept_safety_summary, dept_engineering_summary, dept_operations_summary,
                dept_management_summary, source_references
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            doc_id,
            summary_data["short_summary"],
            summary_data["detailed_summary"],
            json.dumps(summary_data["key_points"]),
            json.dumps(summary_data["keywords"]),
            json.dumps(summary_data["action_items"]),
            json.dumps(summary_data["important_dates"]),
            json.dumps(summary_data.get("equipment_ids", [])),
            json.dumps(summary_data.get("responsible_persons", [])),
            summary_data["dept_safety_summary"],
            summary_data["dept_engineering_summary"],
            summary_data["dept_operations_summary"],
            summary_data["dept_management_summary"],
            json.dumps(summary_data["source_references"])
        ))

        # Check for title/version conflict with existing documents
        existing_same = conn.execute("SELECT id, title, version FROM documents WHERE title = ? AND id != ?", (doc_title, doc_id)).fetchone()
        if existing_same:
            cursor.execute("""
                INSERT INTO conflicts (
                    title, doc1_id, doc2_id, doc1_version, doc2_version,
                    conflict_type, doc1_text, doc2_text, conflict_description, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                f"Version Conflict Detected for '{doc_title}'",
                existing_same["id"], doc_id, existing_same["version"], version,
                "Duplicate Document",
                f"Existing registered version: {existing_same['version']}",
                f"Newly uploaded version: {version}",
                f"Multiple revisions uploaded for '{doc_title}'. Human verification required to determine active standard.",
                "pending_human_verification"
            ))

    conn.commit()
    conn.close()

    return {
        "filename": filename,
        "status": proc_status,
        "document_id": doc_id,
        "title": doc_title,
        "department": department,
        "category": resolved_category,
        "language": detected_lang,
        "error_message": err_msg,
        "summary": summary_data
    }


@app.get("/api/documents")
def list_documents(
    department: Optional[str] = None,
    category: Optional[str] = None,
    file_type: Optional[str] = None,
    language: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None
):
    conn = get_db_connection()
    query = """
        SELECT id, title, filename, file_type, department, category, version,
               page_count, word_count, file_size, status, uploaded_by, upload_date,
               file_hash, language, ocr_applied, error_message
        FROM documents WHERE 1=1
    """
    params = []

    if department and department != "All":
        query += " AND department = ?"
        params.append(department)
    if category and category != "All":
        query += " AND category = ?"
        params.append(category)
    if file_type and file_type != "All":
        query += " AND file_type = ?"
        params.append(file_type.lower().strip('.'))
    if language and language != "All":
        query += " AND language = ?"
        params.append(language)
    if status and status != "All":
        query += " AND status = ?"
        params.append(status)
    if search:
        query += " AND (title LIKE ? OR raw_text LIKE ? OR filename LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%", f"%{search}%"])

    query += " ORDER BY upload_date DESC"
    docs = [dict(r) for r in conn.execute(query, params).fetchall()]
    conn.close()
    return {"documents": docs, "total": len(docs)}


@app.post("/api/documents/upload")
async def upload_document(
    file: UploadFile = File(...),
    department: str = Form("Operations"),
    category: Optional[str] = Form(None),
    version: str = Form("1.0"),
    title: Optional[str] = Form(None)
):
    content = await file.read()
    result = process_single_document_file(
        file_bytes=content,
        filename=file.filename,
        department=department,
        category=category,
        version=version,
        title=title,
        uploaded_by="Station Controller"
    )

    if result["status"] == "duplicate":
        raise HTTPException(status_code=409, detail=result["message"])
    elif result["status"] == "failed":
        return JSONResponse(status_code=422, content=result)

    return result


@app.post("/api/documents/upload-batch")
async def upload_documents_batch(
    files: List[UploadFile] = File(...),
    department: str = Form("Operations"),
    category: Optional[str] = Form(None),
    version: str = Form("1.0")
):
    results = []
    processed_count = 0
    duplicate_count = 0
    failed_count = 0
    ocr_required_count = 0

    for file in files:
        try:
            content = await file.read()
            res = process_single_document_file(
                file_bytes=content,
                filename=file.filename,
                department=department,
                category=category,
                version=version,
                title=None,
                uploaded_by="Station Controller"
            )
            results.append(res)
            if res["status"] == "processed":
                processed_count += 1
            elif res["status"] == "duplicate":
                duplicate_count += 1
            elif res["status"] == "ocr_required":
                ocr_required_count += 1
            else:
                failed_count += 1
        except Exception as e:
            failed_count += 1
            results.append({
                "filename": file.filename,
                "status": "failed",
                "error": f"Internal upload error: {str(e)}"
            })

    return {
        "total": len(files),
        "processed_count": processed_count,
        "duplicate_count": duplicate_count,
        "ocr_required_count": ocr_required_count,
        "failed_count": failed_count,
        "results": results
    }


@app.get("/api/system/ocr-status")
def get_ocr_status():
    return check_ocr_availability()

@app.delete("/api/documents/{doc_id}")
def delete_document(doc_id: int):
    conn = get_db_connection()
    doc = conn.execute("SELECT * FROM documents WHERE id = ?", (doc_id,)).fetchone()
    if not doc:
        conn.close()
        raise HTTPException(status_code=404, detail="Document not found")

    conn.execute("DELETE FROM documents WHERE id = ?", (doc_id,))
    conn.execute("DELETE FROM document_chunks WHERE document_id = ?", (doc_id,))
    conn.execute("DELETE FROM summaries WHERE document_id = ?", (doc_id,))
    conn.commit()
    conn.close()

    return {"message": f"Document #{doc_id} deleted successfully."}

@app.get("/api/documents/{doc_id}/download")
def download_document(doc_id: int):
    conn = get_db_connection()
    doc = conn.execute("SELECT title, filename, file_path, raw_text FROM documents WHERE id = ?", (doc_id,)).fetchone()
    conn.close()

    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = doc["file_path"]
    if os.path.exists(file_path):
        return FileResponse(file_path, filename=doc["filename"])
    
    # Fallback: export raw text as downloadable txt
    temp_export = os.path.join(UPLOAD_DIR, f"{doc['title'].replace(' ', '_')}.txt")
    with open(temp_export, "w", encoding="utf-8") as f:
        f.write(doc["raw_text"] or "No content")
    return FileResponse(temp_export, filename=f"{doc['title'].replace(' ', '_')}.txt")

# ================= AI SUMMARIZATION =================

@app.get("/api/summaries/{doc_id}")
def get_summary(doc_id: int):
    conn = get_db_connection()
    doc = conn.execute("SELECT id, title, department, category, version FROM documents WHERE id = ?", (doc_id,)).fetchone()
    if not doc:
        conn.close()
        raise HTTPException(status_code=404, detail="Document not found")

    row = conn.execute("SELECT * FROM summaries WHERE document_id = ?", (doc_id,)).fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Summary not found for this document")

    return {
        "document": dict(doc),
        "summary": {
            "short_summary": row["short_summary"],
            "detailed_summary": row["detailed_summary"],
            "key_points": json.loads(row["key_points"]),
            "keywords": json.loads(row["keywords"]),
            "action_items": json.loads(row["action_items"]),
            "important_dates": json.loads(row["important_dates"]),
            "equipment_ids": json.loads(row["equipment_ids"]) if "equipment_ids" in row.keys() and row["equipment_ids"] else [],
            "responsible_persons": json.loads(row["responsible_persons"]) if "responsible_persons" in row.keys() and row["responsible_persons"] else [],
            "dept_safety_summary": row["dept_safety_summary"],
            "dept_engineering_summary": row["dept_engineering_summary"],
            "dept_operations_summary": row["dept_operations_summary"],
            "dept_management_summary": row["dept_management_summary"],
            "source_references": json.loads(row["source_references"]),
            "generated_at": row["generated_at"]
        }
    }

# ================= ASK AI (RAG & BILINGUAL) =================

@app.post("/api/ask-ai")
def ask_ai(req: AskAIRequest):
    conn = get_db_connection()
    if req.document_id:
        chunks_rows = conn.execute("""
            SELECT c.*, d.title as document_title 
            FROM document_chunks c 
            JOIN documents d ON c.document_id = d.id 
            WHERE c.document_id = ?
        """, (req.document_id,)).fetchall()
    else:
        chunks_rows = conn.execute("""
            SELECT c.*, d.title as document_title 
            FROM document_chunks c 
            JOIN documents d ON c.document_id = d.id
        """).fetchall()

    chunks = [dict(r) for r in chunks_rows]
    response = ask_ai_rag(req.question, chunks, language=req.language or "en")

    # Save to chat history
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO chat_history (question, answer, language, source_refs)
        VALUES (?, ?, ?, ?)
    """, (req.question, response["answer"], req.language or "en", json.dumps(response["references"])))
    conn.commit()
    conn.close()

    return response

@app.get("/api/ask-ai/history")
def get_chat_history():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM chat_history ORDER BY timestamp DESC LIMIT 20").fetchall()
    history = []
    for r in rows:
        item = dict(r)
        if item.get("source_refs"):
            try:
                item["references"] = json.loads(item["source_refs"])
            except Exception:
                item["references"] = []
        else:
            item["references"] = []
        history.append(item)
    conn.close()
    return {"history": list(reversed(history))}

@app.delete("/api/ask-ai/history")
def clear_chat_history():
    conn = get_db_connection()
    conn.execute("DELETE FROM chat_history")
    conn.commit()
    conn.close()
    return {"message": "Chat history cleared"}

# ================= SMART SEARCH =================

@app.get("/api/search")
def search(q: str = Query(..., min_length=1), department: Optional[str] = None):
    conn = get_db_connection()
    docs = [dict(r) for r in conn.execute("SELECT id, title, department, category, upload_date FROM documents").fetchall()]
    chunks = [dict(r) for r in conn.execute("SELECT id, document_id, page_number, section_title, text_content FROM document_chunks").fetchall()]
    conn.close()

    results = smart_search(q, docs, chunks)
    if department and department != "All":
        results = [r for r in results if r["department"] == department]

    return {"query": q, "total_results": len(results), "results": results}

# ================= INTELLIGENT DOCUMENT MEMORY =================

@app.get("/api/document-memory")
def get_document_memory(q: Optional[str] = None):
    conn = get_db_connection()
    query = "SELECT * FROM document_memory"
    params = []
    if q:
        query += " WHERE incident_title LIKE ? OR equipment_involved LIKE ? OR operational_insight LIKE ?"
        params.extend([f"%{q}%", f"%{q}%", f"%{q}%"])

    rows = conn.execute(query, params).fetchall()
    memories = []
    for r in rows:
        item = dict(r)
        item["related_doc_ids"] = json.loads(item["related_doc_ids"]) if item["related_doc_ids"] else []
        # Fetch related doc titles
        if item["related_doc_ids"]:
            placeholders = ",".join("?" for _ in item["related_doc_ids"])
            docs = conn.execute(f"SELECT id, title, category FROM documents WHERE id IN ({placeholders})", item["related_doc_ids"]).fetchall()
            item["related_docs"] = [dict(d) for d in docs]
        else:
            item["related_docs"] = []
        memories.append(item)

    conn.close()
    return {"memories": memories}

# ================= DOCUMENT CONFLICT DETECTION =================

@app.get("/api/conflicts")
def get_conflicts():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM conflicts ORDER BY created_at DESC").fetchall()
    conflicts = []
    for r in rows:
        item = dict(r)
        doc1 = conn.execute("SELECT title, category, department FROM documents WHERE id = ?", (item["doc1_id"],)).fetchone()
        doc2 = conn.execute("SELECT title, category, department FROM documents WHERE id = ?", (item["doc2_id"],)).fetchone()
        item["doc1"] = dict(doc1) if doc1 else {"title": f"Document #{item['doc1_id']}"}
        item["doc2"] = dict(doc2) if doc2 else {"title": f"Document #{item['doc2_id']}"}
        conflicts.append(item)
    conn.close()
    return {"conflicts": conflicts}

@app.post("/api/conflicts/{conflict_id}/verify")
def verify_conflict(conflict_id: int, req: ConflictResolutionRequest):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE conflicts SET status = ? WHERE id = ?", (req.status, conflict_id))
    conn.commit()
    conn.close()
    return {"message": f"Conflict status updated to {req.status}"}

# ================= HIDDEN KNOWLEDGE DISCOVERY =================

@app.get("/api/hidden-knowledge")
def get_hidden_knowledge():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM hidden_knowledge ORDER BY recurrence_count DESC").fetchall()
    discoveries = []
    for r in rows:
        item = dict(r)
        item["stations_involved"] = json.loads(item["stations_involved"]) if item["stations_involved"] else []
        item["supporting_doc_ids"] = json.loads(item["supporting_doc_ids"]) if item["supporting_doc_ids"] else []
        if item["supporting_doc_ids"]:
            placeholders = ",".join("?" for _ in item["supporting_doc_ids"])
            docs = conn.execute(f"SELECT id, title FROM documents WHERE id IN ({placeholders})", item["supporting_doc_ids"]).fetchall()
            item["supporting_docs"] = [dict(d) for d in docs]
        else:
            item["supporting_docs"] = []
        discoveries.append(item)
    conn.close()
    return {"discoveries": discoveries}

@app.post("/api/hidden-knowledge/detect")
def trigger_pattern_detection():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Query incident documents and summaries
    incident_docs = conn.execute("""
        SELECT d.id, d.title, d.category, d.department, s.equipment_ids, s.action_items, d.raw_text
        FROM documents d
        LEFT JOIN summaries s ON d.id = s.document_id
        WHERE d.category IN ('Incident Report', 'Maintenance Report', 'Incident Log')
           OR d.raw_text LIKE '%failure%' OR d.raw_text LIKE '%defect%' OR d.raw_text LIKE '%incident%'
    """).fetchall()

    detected_alerts = []
    # Check for recurring equipment mentions
    asset_occurrences = {}
    for doc in incident_docs:
        eqs = json.loads(doc["equipment_ids"]) if doc["equipment_ids"] else []
        for eq in eqs:
            if eq not in asset_occurrences:
                asset_occurrences[eq] = []
            asset_occurrences[eq].append(doc["id"])

    # If an asset appears in 2 or more reports, generate early warning
    for asset, doc_ids in asset_occurrences.items():
        if len(doc_ids) >= 2 and len(asset) > 3:
            existing = conn.execute("SELECT id FROM hidden_knowledge WHERE equipment LIKE ?", (f"%{asset}%",)).fetchone()
            if not existing:
                cursor.execute("""
                    INSERT INTO hidden_knowledge (
                        pattern_title, recurrence_count, equipment, stations_involved,
                        discovery_insight, risk_level, supporting_doc_ids, recommended_prevention
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    f"Recurring Fault Pattern on Asset {asset}",
                    len(doc_ids),
                    asset,
                    json.dumps(["Corridor Line 1", "Elevated Viaduct Sector"]),
                    f"Asset '{asset}' has been cited in {len(doc_ids)} distinct technical fault incidents. Early wear pattern detected.",
                    "High",
                    json.dumps(doc_ids),
                    f"Perform ultrasonic non-destructive testing on {asset} and verify torque tolerances."
                ))
                # Generate automated department alert
                cursor.execute("""
                    INSERT INTO alerts (
                        title, alert_type, severity, department, due_date, related_doc_id, is_read
                    ) VALUES (?, ?, ?, ?, ?, ?, ?)
                """, (
                    f"EARLY WARNING: Recurring Fault Trend Detected on {asset} ({len(doc_ids)} incidents)",
                    "recurring_incident", "High", "Engineering", "2026-11-22", doc_ids[0], 0
                ))
                detected_alerts.append(asset)

    conn.commit()
    conn.close()

    return {
        "status": "success",
        "message": f"Pattern detection scan completed across {len(incident_docs)} incident logs.",
        "assets_analyzed": len(asset_occurrences),
        "new_patterns_detected": len(detected_alerts),
        "flagged_assets": detected_alerts
    }

# ================= KNOWLEDGE GRAPH =================

@app.get("/api/knowledge-graph")
def get_knowledge_graph():
    conn = get_db_connection()
    
    nodes = []
    links = []
    node_set = set()

    def add_node(node_id, label, group, details=""):
        if node_id not in node_set:
            node_set.add(node_id)
            nodes.append({
                "id": node_id,
                "label": label,
                "group": group,
                "details": details
            })

    def add_link(source, target, label):
        links.append({
            "source": source,
            "target": target,
            "label": label
        })

    # Department Nodes
    departments = ["Operations", "Engineering", "Safety & Security", "Management", "HR & Finance"]
    for d in departments:
        add_node(f"dept_{d}", d, "Department", f"Metro Department: {d}")

    # Documents
    docs = conn.execute("SELECT id, title, department, category FROM documents").fetchall()
    for d in docs:
        d_id = f"doc_{d['id']}"
        add_node(d_id, d["title"][:30] + "...", "Document", f"Category: {d['category']} | Title: {d['title']}")
        add_link(f"dept_{d['department']}", d_id, "OWNS")

    # Equipment Nodes
    equipment_list = [
        ("eq_escalator", "Transit Escalator ESC-CJ-03", "Mechanical asset at Station 4"),
        ("eq_cbtc", "CBTC Signaling & Wayside Zone Controller", "Radio CBTC automated train control system"),
        ("eq_inverter", "VVVF Traction Inverter TS-08", "Rolling stock 750V DC traction drive"),
        ("eq_tunnel", "Underground Tunnel Egress System", "TEVS ventilation and passenger escape walkway")
    ]
    for eq_id, eq_label, eq_det in equipment_list:
        add_node(eq_id, eq_label, "Equipment", eq_det)

    # Link Equipment to documents and departments
    add_link("doc_2", "eq_escalator", "SPECIFIES_TOLERANCES")
    add_link("doc_3", "eq_escalator", "INVESTIGATES_FAILURE")
    add_link("doc_4", "eq_cbtc", "GOVERNS_DISPATCH")
    add_link("doc_6", "eq_inverter", "REPORTS_THERMAL_CUTOFF")
    add_link("doc_1", "eq_tunnel", "MANDATES_EVACUATION")

    # Dynamic Equipment Links from Ingested Document Summaries
    import re
    sum_rows = conn.execute("SELECT document_id, equipment_ids FROM summaries").fetchall()
    for s in sum_rows:
        if s["equipment_ids"]:
            try:
                eq_list = json.loads(s["equipment_ids"])
                for eq in eq_list:
                    clean_eq = eq.strip()
                    if clean_eq and len(clean_eq) >= 3:
                        eq_node_id = f"eq_{re.sub(r'[^a-zA-Z0-9]', '_', clean_eq.lower())}"
                        add_node(eq_node_id, clean_eq, "Equipment", f"Operational asset identified in technical records: {clean_eq}")
                        add_link(f"doc_{s['document_id']}", eq_node_id, "REFERENCES_ASSET")
            except Exception:
                pass

    # Incidents Nodes
    memories = conn.execute("SELECT id, incident_title, equipment_involved FROM document_memory").fetchall()
    for m in memories:
        m_id = f"inc_{m['id']}"
        add_node(m_id, m["incident_title"][:28] + "...", "Incident", f"Incident: {m['incident_title']}")
        if "Escalator" in m["equipment_involved"]:
            add_link(m_id, "eq_escalator", "AFFECTED")
        elif "CBTC" in m["equipment_involved"]:
            add_link(m_id, "eq_cbtc", "AFFECTED")
        elif "Inverter" in m["equipment_involved"]:
            add_link(m_id, "eq_inverter", "AFFECTED")

    conn.close()

    return {"nodes": nodes, "links": links}

# ================= COMPLIANCE & ALERTS =================

@app.get("/api/alerts")
def get_alerts(department: Optional[str] = None, severity: Optional[str] = None):
    conn = get_db_connection()
    query = "SELECT a.*, d.title as doc_title FROM alerts a LEFT JOIN documents d ON a.related_doc_id = d.id WHERE 1=1"
    params = []

    if department and department != "All":
        query += " AND a.department = ?"
        params.append(department)
    if severity and severity != "All":
        query += " AND a.severity = ?"
        params.append(severity)

    query += " ORDER BY a.is_read ASC, a.due_date ASC"
    alerts = [dict(r) for r in conn.execute(query, params).fetchall()]
    conn.close()
    return {"alerts": alerts}

@app.post("/api/alerts/{alert_id}/acknowledge")
def acknowledge_alert(alert_id: int):
    conn = get_db_connection()
    conn.execute("UPDATE alerts SET is_read = 1 WHERE id = ?", (alert_id,))
    conn.commit()
    conn.close()
    return {"message": "Alert marked as acknowledged"}

# ================= DEPARTMENT WORKSPACE =================

@app.get("/api/departments/{dept_name}")
def get_department_workspace(dept_name: str):
    conn = get_db_connection()
    docs = [dict(r) for r in conn.execute(
        "SELECT id, title, category, version, status, upload_date FROM documents WHERE department LIKE ?",
        (f"%{dept_name}%",)
    ).fetchall()]

    alerts = [dict(r) for r in conn.execute(
        "SELECT * FROM alerts WHERE department LIKE ? ORDER BY due_date ASC",
        (f"%{dept_name}%",)
    ).fetchall()]

    # Quick summaries
    summaries = []
    for d in docs[:3]:
        s = conn.execute("SELECT short_summary, key_points FROM summaries WHERE document_id = ?", (d["id"],)).fetchone()
        if s:
            summaries.append({
                "doc_title": d["title"],
                "short_summary": s["short_summary"],
                "key_points": json.loads(s["key_points"])[:3]
            })

    conn.close()

    metrics = {
        "active_documents": len(docs),
        "pending_actions": len([a for a in alerts if a["is_read"] == 0]),
        "compliance_score": "98.4%",
        "safety_audit_status": "Current"
    }

    return {
        "department": dept_name,
        "metrics": metrics,
        "documents": docs,
        "alerts": alerts,
        "recent_summaries": summaries
    }

# ================= SMART SHIFT HANDOVER BRIEFING =================

@app.post("/api/shift-handover/generate")
def generate_shift_handover(req: ShiftHandoverRequest):
    conn = get_db_connection()
    from datetime import datetime
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # 1. Fetch pending alerts
    alerts_rows = conn.execute("SELECT * FROM alerts WHERE is_read = 0 ORDER BY severity DESC, due_date ASC").fetchall()
    active_alerts = [dict(r) for r in alerts_rows]

    # 2. Fetch recent incidents & document memory
    incidents_rows = conn.execute("SELECT * FROM document_memory ORDER BY id DESC LIMIT 5").fetchall()
    recent_incidents = [dict(r) for r in incidents_rows]

    # 3. Fetch pending conflicts
    conflicts_rows = conn.execute("SELECT * FROM conflicts WHERE status = 'pending_human_verification'").fetchall()
    conflicts = [dict(r) for r in conflicts_rows]

    # 4. Fetch recent documents/circulars
    docs_rows = conn.execute("SELECT id, title, category, department, upload_date FROM documents ORDER BY upload_date DESC LIMIT 6").fetchall()
    recent_docs = [dict(r) for r in docs_rows]

    # 5. Fetch recurring fault patterns
    patterns_rows = conn.execute("SELECT * FROM hidden_knowledge ORDER BY recurrence_count DESC LIMIT 3").fetchall()
    patterns = [dict(r) for r in patterns_rows]

    # Synthesize Equipment Status
    equipment_status = [
        {"asset": "CBTC Signaling & Wayside Zone Controllers", "status": "Caution - Sector 2 Curve", "detail": "Speed limit strictly capped at 60 km/h per Circular CIRC-OPS-2024-V2. Restricted Manual mode on standby."},
        {"asset": "Transit Escalators (All Stations)", "status": "Operational / Monitored", "detail": "ESC-CJ-03 step chain gap restored to 1.8 mm. Hydraulic tension gauge checks scheduled."},
        {"asset": "750V DC Traction Power & Substations", "status": "Normal Revenue Service", "detail": "All substation feeder circuit breakers energized. TEVS push-pull ventilation verified."},
        {"asset": "Rolling Stock Fleet & VVVF Inverters", "status": "Normal Revenue Service", "detail": "High-efficiency filter inspection in progress. Inverter thermal cutoffs nominal."}
    ]

    # Synthesize Incoming Shift Mandatory Checklist
    checklist = [
        {"task": "Verify SCADA 750V DC traction power telemetry and feeder circuit breakers", "done": False, "priority": "Critical"},
        {"task": "Confirm CBTC radio communication link through Sector 2 high-curvature tunnel segment", "done": False, "priority": "Critical"},
        {"task": "Inspect Station 4 escalator ESC-CJ-03 comb plate clearance before 17:00 evening peak surge", "done": False, "priority": "High"},
        {"task": "Cross-check pending Document Conflict regarding tunnel speed ceiling (60 km/h vs 75 km/h)", "done": False, "priority": "High"},
        {"task": "Conduct mandatory bilingual Malayalam/English safety PA announcements at 30-min intervals", "done": False, "priority": "Standard"},
        {"task": "Confirm CMRS statutory safety audit documentation readiness with Safety Lead", "done": False, "priority": "Standard"}
    ]

    # Build Markdown Briefing
    md_lines = [
        f"# METRO RAIL OPERATIONS — SMART SHIFT HANDOVER BRIEFING DOSSIER",
        f"**Shift Designation:** {req.shift_name}",
        f"**Corridor / Division:** {req.station_sector}",
        f"**Outgoing Officer:** {req.outgoing_officer} | **Incoming Officer:** {req.incoming_officer}",
        f"**Generated At:** {now_str} (Automated MetroAI Shift Engine)",
        "",
        "---",
        "### 1. EXECUTIVE OPERATIONAL SUMMARY",
        f"Corridor is currently operating in **Normal Scheduled Revenue Mode** with selective **Speed Advisory (60 km/h)** inside Sector 2 curves due to ballast resonance directives. Headway target is maintained at 180 seconds across the mainline. No train derailments or structural faults recorded in the outgoing shift.",
        "",
        "### 2. CRITICAL UNRESOLVED SAFETY ALERTS & SPEED RESTRICTIONS",
    ]

    if active_alerts:
        for a in active_alerts[:4]:
            md_lines.append(f"- **[{a['severity'].upper()}]** {a['title']} — *Department: {a['department']} | Due: {a['due_date']}*")
    else:
        md_lines.append("- All standard operational safety alerts are acknowledged.")

    md_lines.extend([
        "",
        "### 3. INFRASTRUCTURE & CRITICAL ASSET STATUS",
    ])
    for eq in equipment_status:
        md_lines.append(f"- **{eq['asset']}:** [{eq['status']}] {eq['detail']}")

    md_lines.extend([
        "",
        "### 4. PENDING INCIDENTS & ROOT CAUSE FOLLOW-UPS",
    ])
    for inc in recent_incidents[:3]:
        md_lines.append(f"- **Incident:** {inc['incident_title']} ({inc['incident_date']})")
        md_lines.append(f"  - *Asset:* {inc['equipment_involved']}")
        md_lines.append(f"  - *Root Cause:* {inc['root_cause']}")
        md_lines.append(f"  - *Mandatory Watch:* {inc['operational_insight']}")

    if conflicts:
        md_lines.extend([
            "",
            "### 5. ACTIVE DOCUMENT CONFLICTS REQUIRING ATTENTION",
        ])
        for c in conflicts[:2]:
            md_lines.append(f"- **{c['title']}**: {c['conflict_description']}")

    md_lines.extend([
        "",
        "### 6. RECENTLY INGESTED STANDARD OPERATING PROCEDURES & NOTICES",
    ])
    for d in recent_docs[:4]:
        md_lines.append(f"- *{d['title']}* (Category: {d['category']}, Dept: {d['department']}, Ingested: {d['upload_date'][:10]})")

    md_lines.extend([
        "",
        "### 7. MANDATORY INCOMING SUPERVISOR CHECKLIST",
    ])
    for item in checklist:
        md_lines.append(f"- [ ] **[{item['priority']}]** {item['task']}")

    if req.additional_notes:
        md_lines.extend([
            "",
            "### 8. OUTGOING SUPERVISOR SPECIAL LOG NOTES",
            f"> {req.additional_notes}"
        ])

    briefing_markdown = "\n".join(md_lines)

    structured_data = {
        "shift_name": req.shift_name,
        "station_sector": req.station_sector,
        "outgoing_officer": req.outgoing_officer,
        "incoming_officer": req.incoming_officer,
        "generated_at": now_str,
        "active_alerts_count": len(active_alerts),
        "active_alerts": active_alerts,
        "equipment_status": equipment_status,
        "recent_incidents": recent_incidents,
        "conflicts": conflicts,
        "recent_docs": recent_docs,
        "checklist": checklist,
        "additional_notes": req.additional_notes
    }

    # Save to shift_handovers table
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO shift_handovers (
            shift_title, department, outgoing_officer, incoming_officer,
            briefing_markdown, briefing_json, generated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        req.shift_name,
        req.department or "Operations",
        req.outgoing_officer,
        req.incoming_officer,
        briefing_markdown,
        json.dumps(structured_data),
        now_str
    ))
    handover_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return {
        "id": handover_id,
        "shift_title": req.shift_name,
        "department": req.department,
        "outgoing_officer": req.outgoing_officer,
        "incoming_officer": req.incoming_officer,
        "generated_at": now_str,
        "briefing_markdown": briefing_markdown,
        "structured": structured_data
    }

@app.get("/api/shift-handover/latest")
def get_latest_shift_handover():
    conn = get_db_connection()
    row = conn.execute("SELECT * FROM shift_handovers ORDER BY id DESC LIMIT 1").fetchone()
    conn.close()
    if not row:
        return {"handover": None}
    return {
        "handover": {
            "id": row["id"],
            "shift_title": row["shift_title"],
            "department": row["department"],
            "outgoing_officer": row["outgoing_officer"],
            "incoming_officer": row["incoming_officer"],
            "briefing_markdown": row["briefing_markdown"],
            "structured": json.loads(row["briefing_json"]),
            "generated_at": row["generated_at"]
        }
    }

@app.get("/api/shift-handover/history")
def get_shift_handover_history():
    conn = get_db_connection()
    rows = conn.execute("SELECT id, shift_title, department, outgoing_officer, incoming_officer, generated_at FROM shift_handovers ORDER BY id DESC LIMIT 10").fetchall()
    conn.close()
    return {"history": [dict(r) for r in rows]}

# ================= FRONTEND PRODUCTION STATIC MOUNT =================
from fastapi.staticfiles import StaticFiles

FRONTEND_DIST = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend", "dist")
if os.path.exists(FRONTEND_DIST):
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
