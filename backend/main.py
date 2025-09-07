from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_models import ChatRequest, ChatResponse
from utils import run_agent


# --- Setup ---
app = FastAPI()

# Allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # tighten later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    reply = run_agent(req.message)
    return ChatResponse(reply=reply)