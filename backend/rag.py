from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import CharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings


# 🔹 Create vector database from PDF
def create_rag_system(file_path):
    loader = PyPDFLoader(file_path)
    documents = loader.load()

    # Split text into chunks
    splitter = CharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )
    docs = splitter.split_documents(documents)

    # Create embeddings
    embeddings = HuggingFaceEmbeddings(
        model_name="all-MiniLM-L6-v2"
    )

    # Store in FAISS vector DB
    db = FAISS.from_documents(docs, embeddings)

    return db


# 🔹 Smart retrieval-based answering
def ask_rag(db, query):
    # Step 1: retrieve relevant chunks
    docs = db.similarity_search(query, k=3)

    query_lower = query.lower()
    relevant_sentences = []

    # Step 2: extract relevant sentences
    for doc in docs:
        sentences = doc.page_content.split(".")
        for sentence in sentences:
            sentence_clean = sentence.strip()
            if not sentence_clean:
                continue

            # keyword match (basic intelligence)
            if any(word in sentence_clean.lower() for word in query_lower.split()):
                relevant_sentences.append(sentence_clean)

    # Step 3: fallback if no match
    if not relevant_sentences:
        for doc in docs:
            relevant_sentences.extend(doc.page_content.split("."))

    # Step 4: build final answer (limit size)
    answer = ""
    for sentence in relevant_sentences:
        if len(answer) < 300:
            answer += sentence.strip() + ". "
        else:
            break

    # Step 5: clean output
    unwanted_words = ["React", "FastAPI", "Based on document"]
    for word in unwanted_words:
        answer = answer.replace(word, "")

    return answer.strip()