from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
import shutil

from fastapi.middleware.cors import CORSMiddleware

from rag import create_rag_system, ask_rag

app = FastAPI()

# ✅ CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db = None

class Question(BaseModel):
    question: str


@app.get("/")
def home():
    return {"message": "Backend is running"}


@app.post("/upload")
def upload_file(file: UploadFile = File(...)):
    global db

    file_path = "temp.pdf"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    db = create_rag_system(file_path)

    return {"message": "File uploaded successfully"}


@app.post("/ask")
def ask_question(q: Question):
    global db

    if db is None:
        return {"answer": "Please upload a PDF first."}

    answer = ask_rag(db, q.question)
    return {"answer": answer}