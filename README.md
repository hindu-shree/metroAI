# AI-POWERED INTELLIGENT DOCUMENT SUMMARIZATION AND KNOWLEDGE MANAGEMENT PLATFORM FOR METRO OPERATIONS

An enterprise-grade, modern web application designed for metro rail transit systems to ingest operational manuals, generate AI summaries across department perspectives, uncover latent failure patterns, detect regulatory and instructional contradictions, and preserve institutional memory.

---

## 🚇 Project Overview

Modern metro rail operations produce thousands of pages of Standard Operating Procedures (SOPs), maintenance teardown reports, incident investigations, and regulatory circulars across multiple departments (Operations, Engineering, Safety, Management, and HR).

**MetroAI** solves critical operational bottlenecks by providing:
1. **Interactive 3D Metro Train & Station Portal**: Realistic 3D scene built in Three.js with realistic train dynamics, tracks, and station lighting.
2. **Context-Aware AI Summarization**: Extractive and neural summarization broken down into short executive summaries, detailed section narratives, key points, extracted keywords, action items, important compliance dates, and 4 distinct departmental lenses (Safety, Engineering, Operations, Management).
3. **Grounded RAG "Ask AI" Assistant (Bilingual English & Malayalam)**: Strict citation-grounded operational Q&A with exact document and page references. Full bilingual support in English and Malayalam (`മലയാളം`).
4. **Intelligent Document Memory**: Cross-references historical failure events (e.g., Escalator shear pin fracturing, CBTC radio timeout, Traction Inverter thermal trips) with root causes, applied repairs, and governing SOPs.
5. **Document Conflict Detection**: Automated semantic scanning detecting contradictory speed limits, inspection intervals, and superseded circulars with a human-in-the-loop verification workflow.
6. **Hidden Knowledge Discovery**: Mines incident archives to isolate recurring equipment failure patterns across stations and seasonal conditions (e.g. monsoon humidity sensor tripping, summer afternoon viaduct traction cut-offs).
7. **Interactive Knowledge Graph**: Dynamic visual topological network connecting Departments, Documents, Equipment, Incidents, and SOPs.
8. **Compliance & Statutory Alerts**: Real-time tracking of Commissioner of Metro Railway Safety (CMRS) audits, overdue reviews, and safety directives.
9. **Department Workspaces**: Dedicated operational views for Operations, Engineering, HR & Finance, and Management.

---

## 🎨 Color Theme & UI Design

Strictly styled according to the design specification:
- **Midnight Navy**: `#101C35` (Primary identity, 3D train livery, sidebar)
- **Teal**: `#27C6B5` (Primary accents, action buttons, active states)
- **Soft Lavender**: `#B7A5F5` (Secondary highlights, category badges)
- **White**: `#FFFFFF` (Card surfaces, clean typography)
- **Light Grey**: `#F4F6FA` (Dashboard canvas background)

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **3D Graphics Engine**: Three.js (custom 3D metro train, platform, rails, lighting)
- **Icons**: Lucide React
- **Design System**: Scoped CSS with modern variables, glassmorphism, responsive grid layout

### Backend
- **Framework**: Python FastAPI
- **Web Server**: Uvicorn (ASGI)
- **Database**: SQLite 3 (WAL mode)
- **Security**: JWT Authentication (HS256) & Salted SHA-256 Password Hashing

### AI & Natural Language Processing
- **Document Parsing**: `pypdf` (PDF extraction with page tracking), `python-docx` (Word processing), Text decoding
- **Vector Search & Retrieval**: `scikit-learn` (TF-IDF Vectorizer + Cosine Similarity matching)
- **RAG Engine**: Grounded context retrieval with chunk citation & page reference verification
- **Bilingual NLP**: Dual English & Malayalam query expansion and translation layer
- **Conflict Detection Engine**: Cross-document semantic rule matching
- **Graph Generator**: Directional entity and relationship extraction

---

## 📁 Project Directory Structure

```
metroAI/
├── backend/
│   ├── main.py               # FastAPI application with REST endpoints
│   ├── database.py           # SQLite database schema and connection manager
│   ├── auth.py               # JWT token issuing, verification, password hashing
│   ├── parser.py             # PDF (pypdf), DOCX (python-docx), TXT parser & chunker
│   ├── nlp_engine.py         # AI summarizer, RAG QA, Malayalam translator, search
│   ├── seed_data.py          # Sample metro operational documents and memory seeds
│   ├── requirements.txt      # Python backend dependencies
│   ├── metro_ai.db           # SQLite database
│   └── uploads/              # Storage directory for uploaded documents
├── frontend/
│   ├── index.html            # Vite HTML template
│   ├── package.json          # Node dependencies
│   ├── vite.config.js        # Vite config with API proxy
│   └── src/
│       ├── main.jsx          # React DOM entry point
│       ├── App.jsx           # Main application routing and shell
│       ├── api.js            # Unified API service layer
│       ├── index.css         # Theme stylesheet
│       ├── components/
│       │   ├── Metro3DLogin.jsx # Three.js 3D Metro train, platform & login form
│       │   ├── Sidebar.jsx      # Fixed 14-page navigation sidebar
│       │   └── Navbar.jsx       # Header with search, language switch & alerts
│       └── pages/
│           ├── DashboardView.jsx
│           ├── DocumentManagementView.jsx
│           ├── AISummarizationView.jsx
│           ├── AskAIView.jsx
│           ├── SmartSearchView.jsx
│           ├── KnowledgeGraphView.jsx
│           ├── IntelligentDocumentMemoryView.jsx
│           ├── DocumentConflictDetectionView.jsx
│           ├── HiddenKnowledgeDiscoveryView.jsx
│           ├── ComplianceAlertsView.jsx
│           ├── DepartmentWorkspaceView.jsx
│           ├── UserProfileView.jsx
│           └── SettingsView.jsx
└── README.md
```

---

## ⚡ Quick Start & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 1. Backend Setup & Startup

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Initialize and seed the SQLite database:
   ```bash
   python seed_data.py
   ```
4. Start the FastAPI backend server:
   ```bash
   python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
   ```
   *The backend will be running at `http://127.0.0.1:8000` (Swagger docs at `http://127.0.0.1:8000/docs`).*

### 2. Frontend Setup & Startup

1. In a new terminal, navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your web browser and navigate to:
   **`http://127.0.0.1:5173`**

---

## 🔑 Pre-Loaded Demo Accounts

You can use the one-click demo login buttons on the login card, or enter credentials manually:

| Department | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Operations** | `operator@metro.gov` | `metro123` | Chief Station Controller |
| **Engineering** | `engineer@metro.gov` | `metro123` | Senior Maintenance Lead |
| **Safety & Security** | `safety@metro.gov` | `metro123` | Safety Compliance Officer |
| **Management** | `director@metro.gov` | `metro123` | Operations Director |

*(You can also use the **Register** tab to create a new user account with any custom email and department.)*

---

## 📋 Comprehensive Feature Walkthrough

### 1. 3D Metro Login Page
- Realistic 3D metro train with aerodynamic cab, driver windshield, livery stripes, illuminated passenger saloon windows, dual high-intensity headlights casting light beams onto steel tracks, and station platform pillars.
- Interactive mouse parallax tilting and subtle train gliding/docking animation.
- Tabbed login, user registration with department selection, and password recovery.

### 2. Dashboard
- Key performance metrics: Total Documents, Processed/Indexed Documents, Active Alerts, and Detected Conflicts.
- Quick navigation cards to all core modules.
- Department knowledge distribution chart and live activity feed.

### 3. Document Management
- Upload PDF, DOCX, and TXT files with metadata (Department, Category, Version).
- Automatic text extraction, pagination, chunking, and vector index generation.
- Filter by department, category, or search term.
- Direct Document Viewer modal displaying chunk excerpts and metadata.
- Instant download and deletion actions.

### 4. AI Summarization
- Select any operational document from the dropdown.
- **Short Summary**: Concise executive overview of the protocol.
- **Detailed Summary**: Multi-section structured narrative.
- **Important Points**: Ordered bullet insights.
- **Extracted Keywords**: Domain-weighted tags (`#CBTC`, `#Escalator`, `#Traction`, etc.).
- **Action Items**: Mandatory task checkboxes extracted using imperative NLP.
- **Important Dates**: Calendar intervals and statutory review timelines.
- **Context-Aware Department Lenses**: Toggle between Safety, Engineering, Operations, and Management perspectives to view purpose-tailored summaries.
- **Source Citations**: Exact verbatim quotes linked to specific document pages.

### 5. Ask AI (Grounded RAG & Bilingual Support)
- Ask natural language operational questions.
- Strict anti-hallucination constraint: explicitly indicates if uploaded documents lack information.
- Grounded citations box displaying document title, page number, section, and quote snippet.
- **English & Malayalam Support**: Full support for Malayalam (`മലയാളം`) queries and responses.

### 6. Smart Search
- Natural language and keyword search across all indexed chunks.
- Relevance percentage score calculation via cosine similarity.
- Highlighted text matches within snippet previews.

### 7. Intelligent Document Memory
- Correlates historical breakdowns (e.g. Escalator step chain elongation incident at Station 4) with engineering root cause analysis, corrective resolutions, and governing SOPs.

### 8. Document Conflict Detection
- Identifies contradictory operational directives (e.g. Tunnel speed limit in SOP-OPS-109 v1.0 [75 km/h] versus CIRC-OPS-2024-V2 [60 km/h]).
- Human-in-the-loop verification: controllers can evaluate conflicting sentences side-by-side and mark them as verified or reconciled.

### 9. Hidden Knowledge Discovery
- Discovers latent failure patterns across maintenance logs (e.g. monsoon humidity causing false escalator safety switch trips, high ambient temperatures causing viaduct traction inverter cut-offs).
- Recommends proactive preventative engineering solutions.

### 10. Interactive Knowledge Graph
- Interactive canvas visualization rendering network nodes (Departments, Documents, Equipment, Incidents).
- Click any node to open the entity inspector showing connected relationships and direct search shortcuts.

### 11. Compliance & Alerts
- Statutory audit deadlines (CMRS inspection), outdated document warnings, and recurring equipment alarms.
- Filter by department or severity; one-click acknowledgement.

### 12. Department Workspace
- Dedicated workspace views for Operations, Engineering, Safety, HR & Finance, and Management.
- Isolates relevant documents, department KPIs, and specific alerts.

### 13. User Profile & Settings
- Update user profile details, change security passwords, and toggle interface preferences.
- System settings for RAG chunk size, OCR fallback, and SQLite database health monitoring.

---

## 🧪 Verification & Testing Completed

1. **Authentication**: Login, registration, password hashing, and JWT tokens verified.
2. **Document Ingestion**: PDF, DOCX, and TXT parsing with pagination and chunking verified.
3. **AI RAG Pipeline**: Tested semantic retrieval with exact page citations and confidence scoring.
4. **Bilingual Engine**: Tested both English and Malayalam (`മലയാളം`) query-response flows.
5. **Frontend Build**: Verified full Vite production compilation (`dist/` built successfully in 17.5s with zero errors).
6. **End-to-End Connectivity**: Both backend daemon (`http://127.0.0.1:8000`) and Vite frontend (`http://127.0.0.1:5173`) running and proxying smoothly.
