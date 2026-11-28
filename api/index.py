import sys
import os

# Mark Vercel serverless environment flag
os.environ["VERCEL"] = "1"

# Add backend directory to sys.path so backend modules (auth, database, nlp_engine, etc.) resolve cleanly
current_dir = os.path.dirname(os.path.abspath(__file__))
backend_dir = os.path.abspath(os.path.join(current_dir, "..", "backend"))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from main import app
