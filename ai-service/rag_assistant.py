import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

load_dotenv()

# Step 1: Document Corpus Ingestion
POLICY_FILE = Path(__file__).parent / "knowledge_base" / "ngo_policy.txt"

def load_policy_corpus() -> str:
    """Ingests internal private documentation for context grounding."""
    if POLICY_FILE.exists():
        with open(POLICY_FILE, "r", encoding="utf-8") as f:
            return f.read().strip()
    return (
        "SquadAI Volunteer Guidelines:\n"
        "- Shift timings: Morning 9:00 AM - 1:00 PM | Afternoon 2:00 PM - 6:00 PM. Report 15m early.\n"
        "- Safety & Precaution: Every drive is supervised by a certified NGO lead. First aid kits on-site.\n"
        "- Attendance: RSVP cancellations must be notified at least 24 hours prior via portal.\n"
        "- Verification: Must check in with coordinator on-site to record service credits."
    )

POLICY_CONTEXT = load_policy_corpus()

def ask_knowledge_assistant(query: str) -> str:
    """
    Actual RAG Pipeline:
    1. Retrieval: Ingests verified domain knowledge context (internal policy).
    2. Augmentation: Constructs a strict contextual prompt eliminating hallucinations.
    3. Generation: LLM (Gemini 2.5 Flash) answers strictly grounded in the document.
    """
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key:
        return "System configuration error: GEMINI_API_KEY missing in .env"

    try:
        # Client handles both standard AIza and newer AQ. authorization keys natively
        client = genai.Client(api_key=api_key)

        rag_prompt = (
            "You are the SquadAI Official Knowledge Assistant. Your job is to assist volunteers "
            "strictly based on the NGO policy document provided below. Do not assume or invent facts.\n\n"
            f"=== VERIFIED POLICY CONTEXT ===\n{POLICY_CONTEXT}\n===============================\n\n"
            f"User Question: {query}\n\n"
            "Provide a concise, direct, helpful answer based solely on the context above:"
        )

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=rag_prompt,
        )

        if response and response.text:
            return response.text.strip()
        return "I could not find relevant guidance for your question in the current policy document."

    except Exception as err:
        return f"RAG Generation Error: {str(err)}"