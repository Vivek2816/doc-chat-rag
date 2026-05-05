import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);

    setLoading(true);

    const res = await axios.post("http://localhost:8000/ask", {
      question: input,
    });

    const botMsg = { text: res.data.answer, sender: "bot" };
    setMessages(prev => [...prev, botMsg]);

    setInput("");
    setLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>✨ Doc Chat AI</div>

      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background:
                msg.sender === "user"
                  ? "linear-gradient(135deg, #667eea, #764ba2)"
                  : "#1e293b",
            }}
          >
            {msg.text}
          </div>
        ))}

        {loading && <div style={styles.typing}>Typing...</div>}

        <div ref={chatEndRef}></div>
      </div>

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything from your document..."
        />
        <button style={styles.button} onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#0f172a",
  },
  header: {
    padding: "15px",
    color: "white",
    fontSize: "18px",
    borderBottom: "1px solid #1e293b",
  },
  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  message: {
    padding: "12px 16px",
    borderRadius: "14px",
    color: "white",
    maxWidth: "70%",
    fontSize: "14px",
  },
  typing: {
    color: "#94a3b8",
    fontSize: "12px",
  },
  inputArea: {
    display: "flex",
    padding: "15px",
    borderTop: "1px solid #1e293b",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "#1e293b",
    color: "white",
  },
  button: {
    marginLeft: "10px",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "none",
    background: "#6366f1",
    color: "white",
    cursor: "pointer",
  },
};