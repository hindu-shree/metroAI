import os
import re
import csv
import hashlib
from typing import List, Dict, Any, Optional
from pypdf import PdfReader
from docx import Document as DocxDocument
import email
from email import policy
from email.parser import BytesParser

# Optional Excel library
try:
    import openpyxl
    HAS_OPENPYXL = True
except ImportError:
    HAS_OPENPYXL = False

# Optional OCR library
try:
    import pytesseract
    from PIL import Image
    HAS_PYTESSERACT = True
except ImportError:
    HAS_PYTESSERACT = False


def compute_file_hash(file_path: str) -> str:
    """Computes SHA-256 hash of a file for duplicate detection."""
    sha256 = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(65536):
            sha256.update(chunk)
    return sha256.hexdigest()


def detect_language(text: str) -> str:
    """
    Detects language using Unicode script detection.
    Supports English ('en'), Malayalam ('ml'), or Mixed ('mixed').
    """
    if not text or not text.strip():
        return "en"

    # Malayalam Unicode Block: \u0D00 to \u0D7F
    malayalam_chars = len(re.findall(r'[\u0D00-\u0D7F]', text))
    latin_chars = len(re.findall(r'[a-zA-Z]', text))

    total_alpha = malayalam_chars + latin_chars
    if total_alpha == 0:
        return "en"

    ml_ratio = malayalam_chars / total_alpha
    if ml_ratio > 0.4:
        if latin_chars > 20 and ml_ratio < 0.85:
            return "mixed"
        return "ml"
    elif ml_ratio > 0.05:
        return "mixed"
    else:
        return "en"


def detect_category(filename: str, text: str, fallback_category: str = "SOP") -> str:
    """
    Detects document category based on filename and content heuristics.
    Categories: SOP, Incident Report, Maintenance Report, Shift Handover, Email, Safety Notice.
    """
    fn_lower = filename.lower()
    text_sample = (text[:3000] if text else "").lower()

    if fn_lower.endswith(".eml") or "subject:" in text_sample and "from:" in text_sample:
        return "Email"

    if any(k in fn_lower or k in text_sample for k in ["shift handover", "shift log", "duty log", "station diary", "handover report", "shift supervisor"]):
        return "Shift Handover"

    if any(k in fn_lower or k in text_sample for k in ["incident", "failure", "accident", "emergency", "derailment", "outage", "breakdown", "actuation"]):
        return "Incident Report"

    if any(k in fn_lower or k in text_sample for k in ["maintenance", "inspection", "overhaul", "servicing", "lubrication", "pm-", "monthly check", "rolling stock check"]):
        return "Maintenance Report"

    if any(k in fn_lower or k in text_sample for k in ["safety notice", "hazard alert", "safety circular", "compliance warning", "advisory", "mandatory safety"]):
        return "Safety Notice"

    if any(k in fn_lower or k in text_sample for k in ["sop", "standard operating procedure", "operating protocol", "procedure manual", "operating standard"]):
        return "SOP"

    valid_categories = ["SOP", "Incident Report", "Maintenance Report", "Shift Handover", "Email", "Safety Notice"]
    if fallback_category in valid_categories:
        return fallback_category

    return "SOP"


def check_ocr_availability() -> Dict[str, Any]:
    """Checks if Tesseract OCR engine is installed and configured."""
    has_binary = False
    try:
        import subprocess
        res = subprocess.run(["tesseract", "--version"], capture_output=True, text=True)
        if res.returncode == 0:
            has_binary = True
    except Exception:
        has_binary = False

    return {
        "pytesseract_installed": HAS_PYTESSERACT,
        "tesseract_binary_available": has_binary,
        "ready": HAS_PYTESSERACT and has_binary
    }


def extract_text_from_file(file_path: str, file_type: str) -> Dict[str, Any]:
    """
    Robust multi-format document parser.
    Supports PDF, DOCX, TXT, XLSX, CSV, and EML.
    Extracts text, metadata, page estimations, and flags scanned/OCR status.
    """
    file_type = file_type.lower().strip('.')
    pages = []
    full_text = ""
    metadata = {}
    is_scanned = False
    ocr_applied = False
    error_message = None

    # 1. PDF Parser
    if file_type == "pdf":
        try:
            reader = PdfReader(file_path)
            total_extracted_chars = 0
            for idx, page in enumerate(reader.pages):
                text = page.extract_text() or ""
                trimmed = text.strip()
                total_extracted_chars += len(trimmed)
                pages.append({"page_number": idx + 1, "text": trimmed})
                full_text += f"\n[Page {idx+1}]\n" + trimmed

            # Scanned PDF check: multiple pages with zero or negligible text (< 30 characters total)
            if len(reader.pages) > 0 and total_extracted_chars < 30:
                is_scanned = True
                ocr_info = check_ocr_availability()
                if ocr_info["ready"]:
                    # Attempt OCR if binary available
                    try:
                        from pdf2image import convert_from_path
                        images = convert_from_path(file_path, first_page=1, last_page=min(5, len(reader.pages)))
                        ocr_text = ""
                        for ocr_idx, img in enumerate(images):
                            t = pytesseract.image_to_string(img)
                            pages[ocr_idx]["text"] = t.strip()
                            ocr_text += f"\n[Page {ocr_idx+1} OCR]\n" + t.strip()
                        full_text = ocr_text
                        ocr_applied = True
                    except Exception as ocr_err:
                        error_message = f"Scanned PDF detected. OCR attempted but encountered: {str(ocr_err)}"
                else:
                    error_message = "Scanned PDF detected (contains images with no extractable text). OCR integration prepared; requires Tesseract-OCR binary on host system."
        except Exception as e:
            error_message = f"Error reading PDF: {str(e)}"
            pages.append({"page_number": 1, "text": ""})

    # 2. DOCX Parser
    elif file_type in ["docx", "doc"]:
        try:
            doc = DocxDocument(file_path)
            paragraphs = []
            
            # Paragraphs
            for p in doc.paragraphs:
                if p.text.strip():
                    paragraphs.append(p.text.strip())

            # Tables in DOCX
            for table in doc.tables:
                table_rows = []
                for row in table.rows:
                    row_cells = [cell.text.strip().replace("\n", " ") for cell in row.cells]
                    if any(row_cells):
                        table_rows.append(" | ".join(row_cells))
                if table_rows:
                    paragraphs.append("\n[Structured Table]\n" + "\n".join(table_rows))

            full_text = "\n\n".join(paragraphs)
            words = full_text.split()
            page_size = 350
            for i in range(0, max(1, len(words)), page_size):
                chunk = " ".join(words[i:i + page_size])
                pages.append({"page_number": (i // page_size) + 1, "text": chunk})
            if not pages:
                pages.append({"page_number": 1, "text": full_text})
        except Exception as e:
            error_message = f"Error reading DOCX: {str(e)}"
            pages.append({"page_number": 1, "text": ""})

    # 3. Excel Spreadsheet (.xlsx)
    elif file_type in ["xlsx", "xls"]:
        if not HAS_OPENPYXL:
            error_message = "openpyxl library not available for XLSX parsing."
            pages.append({"page_number": 1, "text": ""})
        else:
            try:
                wb = openpyxl.load_workbook(file_path, data_only=True)
                sheet_chunks = []
                total_rows = 0

                for sheet_idx, sheet_name in enumerate(wb.sheetnames):
                    ws = wb[sheet_name]
                    sheet_text = [f"=== Sheet: {sheet_name} ==="]
                    rows_in_sheet = 0
                    
                    for row in ws.iter_rows(values_only=True):
                        # Filter empty rows
                        non_empty = [str(cell).strip() for cell in row if cell is not None and str(cell).strip()]
                        if non_empty:
                            sheet_text.append(" | ".join(non_empty))
                            rows_in_sheet += 1
                            total_rows += 1

                    formatted_sheet = "\n".join(sheet_text)
                    sheet_chunks.append(formatted_sheet)
                    pages.append({"page_number": sheet_idx + 1, "text": formatted_sheet})

                full_text = "\n\n".join(sheet_chunks)
                metadata["sheets"] = wb.sheetnames
                metadata["total_rows"] = total_rows
            except Exception as e:
                error_message = f"Error reading Excel file: {str(e)}"
                pages.append({"page_number": 1, "text": ""})

    # 4. CSV File (.csv)
    elif file_type == "csv":
        try:
            with open(file_path, "r", encoding="utf-8", errors="replace") as f:
                sample = f.read(4096)
                f.seek(0)
                try:
                    dialect = csv.Sniffer().sniff(sample)
                    delimiter = dialect.delimiter
                except Exception:
                    delimiter = ","
                
                reader = csv.reader(f, delimiter=delimiter)
                rows = []
                for row_idx, row in enumerate(reader):
                    cleaned = [cell.strip() for cell in row if cell.strip()]
                    if cleaned:
                        rows.append(" | ".join(cleaned))

                # Break into pages of ~50 rows per page
                page_row_count = 50
                for p_idx in range(0, max(1, len(rows)), page_row_count):
                    page_slice = rows[p_idx:p_idx + page_row_count]
                    pages.append({"page_number": (p_idx // page_row_count) + 1, "text": "\n".join(page_slice)})

                full_text = "\n".join(rows)
                metadata["total_rows"] = len(rows)
                metadata["delimiter"] = delimiter
        except Exception as e:
            error_message = f"Error reading CSV: {str(e)}"
            pages.append({"page_number": 1, "text": ""})

    # 5. Email File (.eml)
    elif file_type == "eml":
        try:
            with open(file_path, "rb") as f:
                msg = BytesParser(policy=policy.default).parse(f)

            subject = msg.get("Subject", "No Subject")
            from_addr = msg.get("From", "Unknown")
            to_addr = msg.get("To", "Unknown")
            date_str = msg.get("Date", "Unknown Date")
            cc_addr = msg.get("Cc", "")

            # Extract body
            body_text = ""
            body_part = msg.get_body(preferencelist=('plain', 'html'))
            if body_part:
                body_text = body_part.get_content()
                # If html, strip basic tags
                if body_part.get_content_subtype() == 'html':
                    body_text = re.sub(r'<[^>]+>', ' ', body_text)
                    body_text = re.sub(r'\s+', ' ', body_text).strip()

            attachments = []
            for part in msg.iter_attachments():
                fn = part.get_filename()
                if fn:
                    attachments.append(fn)

            headers_text = (
                f"EMAIL TRANSMISSION RECORD\n"
                f"Subject: {subject}\n"
                f"From: {from_addr}\n"
                f"To: {to_addr}\n"
                f"Date: {date_str}\n"
            )
            if cc_addr:
                headers_text += f"Cc: {cc_addr}\n"
            if attachments:
                headers_text += f"Attachments: {', '.join(attachments)}\n"

            full_text = f"{headers_text}\n--- Message Body ---\n{body_text}"
            pages.append({"page_number": 1, "text": full_text})
            
            metadata["subject"] = subject
            metadata["from"] = from_addr
            metadata["to"] = to_addr
            metadata["date"] = date_str
            metadata["attachments"] = attachments
        except Exception as e:
            error_message = f"Error reading EML file: {str(e)}"
            pages.append({"page_number": 1, "text": ""})

    # 6. Plain Text / Default (.txt, .log)
    else:
        try:
            # Try UTF-8 first, fallback to Latin-1
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    full_text = f.read()
            except UnicodeDecodeError:
                with open(file_path, "r", encoding="latin-1", errors="replace") as f:
                    full_text = f.read()

            words = full_text.split()
            page_size = 400
            for i in range(0, max(1, len(words)), page_size):
                chunk = " ".join(words[i:i + page_size])
                pages.append({"page_number": (i // page_size) + 1, "text": chunk})
            if not pages:
                pages.append({"page_number": 1, "text": full_text})
        except Exception as e:
            error_message = f"Error reading TXT: {str(e)}"
            pages.append({"page_number": 1, "text": ""})

    words_count = len(full_text.split())
    detected_lang = detect_language(full_text)

    # Determine processing status
    if error_message and ("Scanned PDF detected" in error_message or is_scanned):
        status = "ocr_required"
    elif error_message or (len(full_text.strip()) == 0):
        status = "failed"
        if not error_message:
            error_message = "File contained zero extractable text."
    else:
        status = "processed"

    return {
        "full_text": full_text,
        "page_count": max(1, len(pages)),
        "word_count": words_count,
        "pages": pages,
        "language": detected_lang,
        "metadata": metadata,
        "is_scanned": is_scanned,
        "ocr_applied": ocr_applied,
        "status": status,
        "error_message": error_message
    }


def chunk_document(pages: List[Dict[str, Any]], target_chunk_size: int = 250) -> List[Dict[str, Any]]:
    """
    Splits extracted pages/sheets into semantically coherent overlapping chunks.
    Preserves section titles, page numbers, and context across all document formats.
    """
    chunks = []
    chunk_idx = 0

    for page_info in pages:
        p_num = page_info.get("page_number", 1)
        p_text = page_info.get("text", "")
        if not p_text.strip():
            continue

        # Split into paragraphs or line blocks
        paragraphs = [p.strip() for p in re.split(r'\n{2,}|\r\n{2,}', p_text) if p.strip()]
        if not paragraphs:
            paragraphs = [p_text.strip()]

        current_chunk = []
        current_words = 0

        for para in paragraphs:
            para_words = len(para.split())
            if current_words + para_words > target_chunk_size and current_chunk:
                section_heading = current_chunk[0][:60] if current_chunk else f"Page {p_num} Section"
                chunks.append({
                    "chunk_index": chunk_idx,
                    "page_number": p_num,
                    "section_title": section_heading.replace("\n", " ").strip(),
                    "text_content": "\n".join(current_chunk)
                })
                chunk_idx += 1
                current_chunk = [para]
                current_words = para_words
            else:
                current_chunk.append(para)
                current_words += para_words

        if current_chunk:
            section_heading = current_chunk[0][:60] if current_chunk else f"Page {p_num} Section"
            chunks.append({
                "chunk_index": chunk_idx,
                "page_number": p_num,
                "section_title": section_heading.replace("\n", " ").strip(),
                "text_content": "\n".join(current_chunk)
            })
            chunk_idx += 1

    return chunks
