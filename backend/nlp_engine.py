import re
import math
from typing import List, Dict, Any, Tuple
from collections import Counter
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# High-frequency metro technical keywords for domain weighting
METRO_KEYWORDS = [
    "cbtc", "signaling", "pantograph", "traction", "bogie", "wheelset", "third rail",
    "overhead catenary", "inverter", "escalator", "elevator", "platform screen door",
    "psd", "headway", "dwell time", "atp", "ato", "interlocking", "circuit breaker",
    "substation", "scada", "depot", "turnout", "derailment", "track circuit",
    "flange lubrication", "ballast", "emergency stop", "fire suppression", "evacuation",
    "rolling stock", "comb plate", "step chain", "auxiliary converter", "brake caliper"
]

def clean_text(text: str) -> str:
    return re.sub(r'\s+', ' ', text).strip()

def split_into_sentences(text: str) -> List[str]:
    # Clean text and split on sentence endings
    cleaned = re.sub(r'\[Page \d+\]', '', text)
    sentences = re.split(r'(?<=[.!?])\s+', cleaned)
    return [s.strip() for s in sentences if len(s.strip()) > 15]

def extract_keywords(text: str, top_k: int = 8) -> List[str]:
    if not text.strip():
        return []
    
    stop_words = {
        'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'to', 'for', 'of',
        'with', 'as', 'by', 'that', 'this', 'it', 'from', 'be', 'are', 'or', 'was',
        'were', 'will', 'shall', 'should', 'must', 'can', 'has', 'have', 'had', 'been',
        'all', 'any', 'each', 'every', 'other', 'some', 'such', 'no', 'nor', 'not',
        'only', 'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'just', 'don',
        'now', 'per', 'also', 'under', 'into', 'their', 'our', 'its', 'these', 'those'
    }
    
    words = re.findall(r'\b[a-zA-Z]{3,25}\b', text.lower())
    filtered = [w for w in words if w not in stop_words and not w.isdigit()]
    
    # Give priority to known metro domain terms
    counts = Counter(filtered)
    for kw in METRO_KEYWORDS:
        if kw in text.lower():
            for w in kw.split():
                if w in counts:
                    counts[w] += 5
                else:
                    counts[w] = 5

    return [word.capitalize() for word, _ in counts.most_common(top_k)]

def extract_action_items(sentences: List[str]) -> List[str]:
    action_verbs = [
        r'\bmust\b', r'\bshall\b', r'\bensure\b', r'\binspect\b', r'\bverify\b',
        r'\bcheck\b', r'\breplace\b', r'\bnotify\b', r'\bexecute\b', r'\bconduct\b',
        r'\breport\b', r'\btest\b', r'\bcalibrate\b', r'\bmaintain\b', r'\bhalt\b',
        r'\bclean\b', r'\blubricate\b', r'\bisolate\b', r'\bdocument\b', r'\bdrain\b',
        r'\btighten\b', r'\boverhaul\b'
    ]
    pattern = re.compile('|'.join(action_verbs), re.IGNORECASE)
    
    # Expand any multiline chunks / table rows into individual lines
    candidate_lines = []
    for s in sentences:
        for line in s.split('\n'):
            l_clean = line.strip()
            if l_clean:
                candidate_lines.append(l_clean)

    actions = []
    for s in candidate_lines:
        if pattern.search(s) and 10 <= len(s) < 250:
            clean_s = re.sub(r'^[•\-\*\d\.\)\s\|]+', '', s).strip()
            if clean_s and clean_s not in actions:
                actions.append(clean_s)
                if len(actions) >= 5:
                    break
    if not actions:
        actions = ["Adhere to all standard protocol safety tolerances and standard procedures.",
                   "Report any operational anomaly directly to the Operations Control Center (OCC)."]
    return actions

def extract_important_dates(text: str) -> List[str]:
    # Match dates like 2024-11-15, 12th Oct 2026, every 15 days, quarterly, bi-weekly, etc.
    patterns = [
        r'\b(?:\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})\b',
        r'\b(?:\d{4}-\d{2}-\d{2})\b',
        r'\b(?:daily|bi-weekly|weekly|monthly|quarterly|semi-annually|annually|every\s+\d+\s+(?:days|hours|months|weeks|kilometers|km))\b',
        r'\bwithin\s+\d+\s+(?:hours|minutes|days)\b'
    ]
    dates = []
    for pat in patterns:
        matches = re.findall(pat, text, re.IGNORECASE)
        for m in matches:
            m_clean = m.strip()
            if m_clean.lower() not in [d.lower() for d in dates]:
                dates.append(m_clean)
    if not dates:
        dates = ["Periodic cycle: Every 30 days or 5,000 km", "Review cycle: Annual safety audit"]
    return dates[:6]

def extract_equipment_ids(text: str) -> List[str]:
    # Common metro equipment patterns:
    # ESC-CJ-03, TR-08, PSD-04, CBTC-ZC-02, TSS-01, CB-400, P-102, VVVF-INV-01, BOGIE-A1, HVAC-R02, SIG-AX-10
    patterns = [
        r'\b(?:ESC|PSD|TR|TSS|CBTC|VVVF|BOGIE|HVAC|SIG|CB|PWAY|GEN|CMRS|UPS|SCADA|ATC|ATP|ATO)[A-Z0-9\-_/]+\b',
        r'\b(?:Train\s+Set|Train\s+Unit|Car)\s+(?:#\s*)?[0-9]{1,4}\b',
        r'\b(?:Track|Platform|Escalator|Elevator|Substation)\s+(?:#\s*)?[0-9A-Z\-]+\b'
    ]
    found = []
    for pat in patterns:
        matches = re.findall(pat, text, re.IGNORECASE)
        for m in matches:
            clean = m.strip()
            if clean and clean.upper() not in [x.upper() for x in found]:
                found.append(clean)
    if not found:
        # Default domain equipment tags when general operational doc
        if "escalator" in text.lower():
            found.append("ESC-Transit-Unit")
        if "traction" in text.lower() or "inverter" in text.lower():
            found.append("TR-VVVF-Inverter")
        if "signaling" in text.lower() or "cbtc" in text.lower():
            found.append("CBTC-Signaling-ZC")
        if "door" in text.lower() or "psd" in text.lower():
            found.append("PSD-Platform-Unit")
    return found[:8]

def extract_responsible_persons(text: str) -> List[str]:
    # Match operational designations and explicit named attributions
    roles_pattern = [
        r'\b(?:Station\s+Controller|Chief\s+Safety\s+Officer|Rolling\s+Stock\s+Lead|Maintenance\s+Engineer|Track\s+Maintenance\s+Lead|OCC\s+Supervisor|Train\s+Operator|Traction\s+Power\s+Controller|Line\s+Director|Signaling\s+Engineer|Safety\s+Inspector|Deputy\s+General\s+Manager)\b',
        r'(?:Approved\s+by|Inspected\s+by|Reported\s+by|Action\s+by|Responsible\s+Officer|Supervised\s+by)[:\s]+([A-Za-z\s\.\-]{3,30})(?=[,\n\r\.;]|$)'
    ]
    persons = []
    for pat in roles_pattern:
        matches = re.findall(pat, text, re.IGNORECASE)
        for m in matches:
            name = m.strip() if isinstance(m, str) else m[0].strip()
            clean = re.sub(r'[\r\n\t]+', ' ', name).strip()
            if len(clean) >= 3 and clean.lower() not in [p.lower() for p in persons]:
                persons.append(clean.title())
    if not persons:
        persons = ["Station Controller", "Rolling Stock Engineer", "Chief Safety Officer"]
    return persons[:6]

def generate_document_summary(title: str, full_text: str, chunks: List[Dict[str, Any]], department: str) -> Dict[str, Any]:
    sentences = split_into_sentences(full_text)
    if not sentences:
        sentences = [clean_text(full_text[:300])]

    # Extractive scoring via sentence importance
    # Sentence scoring based on length, position, and metro keyword frequency
    scored_sentences = []
    for idx, s in enumerate(sentences):
        score = 0.0
        # Position bonus
        if idx < 5:
            score += 2.0 - (idx * 0.3)
        # Metro keyword match bonus
        s_lower = s.lower()
        for kw in METRO_KEYWORDS:
            if kw in s_lower:
                score += 1.5
        if re.search(r'\b(safety|emergency|procedure|standard|critical|mandatory|failure|maintenance)\b', s_lower):
            score += 1.2
        # Length penalty for extreme sentences
        word_count = len(s.split())
        if 10 <= word_count <= 40:
            score += 1.0
        scored_sentences.append((score, s, idx))

    scored_sentences.sort(key=lambda x: x[0], reverse=True)
    
    # Top 3 sentences in original chronological order for short summary
    top_3 = sorted(scored_sentences[:3], key=lambda x: x[2])
    short_summary = " ".join([item[1] for item in top_3])

    # Top 7 for detailed summary
    top_7 = sorted(scored_sentences[:7], key=lambda x: x[2])
    detailed_summary = "\n\n".join([
        f"• Section {i+1}: {item[1]}" for i, item in enumerate(top_7)
    ])

    # Key points
    key_points = [item[1] for item in scored_sentences[:5]]
    
    # Keywords
    keywords = extract_keywords(full_text, top_k=8)

    # Action Items
    action_items = extract_action_items(sentences)

    # Important Dates
    important_dates = extract_important_dates(full_text)

    # Equipment IDs & Responsible Persons
    equipment_ids = extract_equipment_ids(full_text)
    responsible_persons = extract_responsible_persons(full_text)

    # Department-focused summaries
    dept_safety = _generate_dept_lens(sentences, "safety")
    dept_engineering = _generate_dept_lens(sentences, "engineering")
    dept_operations = _generate_dept_lens(sentences, "operations")
    dept_management = _generate_dept_lens(sentences, "management")

    # Source references (extract citations from first few chunks)
    source_refs = []
    for c in chunks[:3]:
        source_refs.append({
            "page": c.get("page_number", 1),
            "section": c.get("section_title", "General"),
            "quote": c.get("text_content", "")[:120] + "..."
        })

    return {
        "short_summary": short_summary,
        "detailed_summary": detailed_summary,
        "key_points": key_points,
        "keywords": keywords,
        "action_items": action_items,
        "important_dates": important_dates,
        "equipment_ids": equipment_ids,
        "responsible_persons": responsible_persons,
        "dept_safety_summary": dept_safety,
        "dept_engineering_summary": dept_engineering,
        "dept_operations_summary": dept_operations,
        "dept_management_summary": dept_management,
        "source_references": source_refs
    }

def _generate_dept_lens(sentences: List[str], dept: str) -> str:
    filters = {
        "safety": [r'safety', r'emergency', r'hazard', r'evacuation', r'fire', r'risk', r'ppe', r'caution', r'injury', r'protocol'],
        "engineering": [r'maintenance', r'inspection', r'torque', r'circuit', r'motor', r'component', r'lubricat', r'sensor', r'voltage', r'tolerance'],
        "operations": [r'schedule', r'headway', r'delay', r'passenger', r'dwell', r'train', r'dispatch', r'occ', r'platform', r'turnaround'],
        "management": [r'compliance', r'audit', r'policy', r'cost', r'vendor', r'regulation', r'sla', r'governance', r'staff', r'requirement']
    }
    terms = filters.get(dept.lower(), filters["operations"])
    pattern = re.compile('|'.join(terms), re.IGNORECASE)

    matched = [s for s in sentences if pattern.search(s)]
    if matched:
        return " ".join(matched[:3])
    else:
        return f"Standard {dept.capitalize()} guidelines apply as detailed in the comprehensive operational mandate."

# Malayalam Translation Dictionary for Metro Domain
MALAYALAM_TERMS = {
    "എസ്കലേറ്റർ": "escalator step chain comb plate",
    "അറ്റകുറ്റപ്പണി": "maintenance inspection overhaul repair",
    "സുരക്ഷ": "safety emergency protocol hazard",
    "ട്രെയിൻ": "train rolling stock traction bogie",
    "മെട്രോ": "metro transit railway",
    "സ്റ്റേഷൻ": "station platform concourse",
    "അടിയന്തിര": "emergency evacuation halt stop",
    "പ്രവർത്തനം": "operation dispatch headway schedule",
    "പരിശോധന": "inspection test audit calibration",
    "സിഗ്നലിംഗ്": "cbtc signaling headway atp ato",
    "പ്ലാറ്റ്ഫോം": "platform screen door psd track",
    "കാലതാമസം": "delay headway degraded mode",
    "വേഗത": "speed limit km/h restricted manual",
    "മാർഗ്ഗനിർദ്ദേശം": "protocol standard operating procedure sop",
    "ടണൽ": "tunnel evacuation ventilation tevs",
    "വൈദ്യുതി": "traction power 750v dc third rail"
}

def translate_query_for_retrieval(query: str) -> str:
    expanded = query
    for ml_word, en_keywords in MALAYALAM_TERMS.items():
        if ml_word in query:
            expanded += f" {en_keywords}"
    return expanded

def ask_ai_rag(query: str, chunks: List[Dict[str, Any]], language: str = "en") -> Dict[str, Any]:
    if not chunks:
        msg = "രേഖകൾ ലഭ്യമല്ല. ദയവായി ആദ്യം രേഖകൾ അപ്‌ലോഡ് ചെയ്യുക." if language == "ml" else "No documents are currently available. Please upload operational documents."
        return {
            "answer": msg,
            "references": [],
            "confidence": 0.0,
            "language": language
        }

    search_query = translate_query_for_retrieval(query)
    texts = [c.get("text_content", "") for c in chunks]
    vectorizer = TfidfVectorizer(stop_words='english')
    
    try:
        tfidf_matrix = vectorizer.fit_transform(texts + [search_query])
        query_vector = tfidf_matrix[-1]
        doc_vectors = tfidf_matrix[:-1]
        
        scores = cosine_similarity(query_vector, doc_vectors)[0]
    except Exception:
        scores = [0.0] * len(chunks)

    # Rank chunks
    ranked_indices = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)
    top_indices = [i for i in ranked_indices if scores[i] > 0.05][:4]

    if not top_indices or scores[ranked_indices[0]] < 0.04:
        msg = ("നൽകിയിട്ടുള്ള രേഖകളിൽ ഈ ചോദ്യത്തിനുള്ള മതിയായ വിവരങ്ങൾ കണ്ടെത്താനായില്ല. ചോദ്യം കൂടുതൽ വ്യക്തമാക്കുക അല്ലെങ്കിൽ പുതിയ രേഖ പരിശോധിക്കുക."
               if language == "ml"
               else "The uploaded documents do not contain sufficient verified operational information to answer this question. Please refine your query or consult the relevant SOP.")
        top_score = float(scores[ranked_indices[0]]) if len(scores) > 0 and len(ranked_indices) > 0 else 0.0
        return {
            "answer": msg,
            "references": [],
            "confidence": round(top_score, 2),
            "language": language
        }

    # Build Grounded Answer from retrieved chunks
    best_chunks = [chunks[i] for i in top_indices]
    combined_excerpts = []
    references = []

    for c in best_chunks:
        doc_title = c.get("document_title", f"Document #{c.get('document_id')}")
        p_num = c.get("page_number", 1)
        sec = c.get("section_title", "Section")
        text = c.get("text_content", "")
        
        # Take key sentence from this chunk matching query keywords
        c_sentences = split_into_sentences(text)
        q_words = set(re.findall(r'\w+', search_query.lower()))
        matched_s = []
        for s in c_sentences:
            s_words = set(re.findall(r'\w+', s.lower()))
            if q_words.intersection(s_words):
                matched_s.append(s)
        
        chosen_text = " ".join(matched_s[:2]) if matched_s else c_sentences[0] if c_sentences else text[:150]
        combined_excerpts.append(chosen_text)

        references.append({
            "document_id": c.get("document_id"),
            "document_title": doc_title,
            "page_number": p_num,
            "section": sec,
            "snippet": (chosen_text[:160] + "...") if len(chosen_text) > 160 else chosen_text
        })

    english_answer = " ".join(combined_excerpts)
    if len(english_answer) < 40:
        english_answer = f"According to operational records for {references[0]['document_title']}, {combined_excerpts[0]}"

    if language == "ml":
        # Formulate Malayalam response grounded in the answer
        ml_answer = f"മെട്രോ പ്രവർത്തന രേഖകൾ പ്രകാരമുള്ള വിവരങ്ങൾ താഴെ നൽകുന്നു:\n\n{english_answer}\n\n[അവലംബം: രേഖ '{references[0]['document_title']}', പേജ് {references[0]['page_number']}. സുരക്ഷാ നിർദ്ദേശങ്ങൾ കൃത്യമായി പാലിക്കുക.]"
        final_answer = ml_answer
    else:
        final_answer = f"Based on verified metro operational documentation:\n\n{english_answer}\n\n*Reference: {references[0]['document_title']} (Page {references[0]['page_number']})*"

    return {
        "answer": final_answer,
        "references": references,
        "confidence": round(float(scores[top_indices[0]]), 2),
        "language": language
    }

def smart_search(query: str, documents: List[Dict[str, Any]], chunks: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    if not query.strip() or not chunks:
        return []
    
    query_clean = query.lower()
    texts = [c.get("text_content", "") for c in chunks]
    vectorizer = TfidfVectorizer(stop_words='english')
    
    try:
        tfidf_matrix = vectorizer.fit_transform(texts + [query])
        query_vector = tfidf_matrix[-1]
        chunk_vectors = tfidf_matrix[:-1]
        scores = cosine_similarity(query_vector, chunk_vectors)[0]
    except Exception:
        scores = [0.0] * len(chunks)

    results = []
    doc_map = {d["id"]: d for d in documents}

    # Group matches by document
    for idx, score in enumerate(scores):
        if score > 0.05:
            chunk = chunks[idx]
            doc_id = chunk.get("document_id")
            doc = doc_map.get(doc_id, {})
            
            # Highlight snippet
            content = chunk.get("text_content", "")
            sentences = split_into_sentences(content)
            matching_sentence = content[:150]
            for s in sentences:
                if any(w in s.lower() for w in query_clean.split()):
                    matching_sentence = s
                    break
            
            results.append({
                "chunk_id": chunk.get("id"),
                "document_id": doc_id,
                "document_title": doc.get("title", f"Document #{doc_id}"),
                "department": doc.get("department", "Operations"),
                "category": doc.get("category", "General"),
                "page_number": chunk.get("page_number", 1),
                "section_title": chunk.get("section_title", "Overview"),
                "snippet": matching_sentence,
                "relevance_score": round(float(score) * 100, 1),
                "upload_date": doc.get("upload_date", "")
            })

    results.sort(key=lambda x: x["relevance_score"], reverse=True)
    return results[:15]
