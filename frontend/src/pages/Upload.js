import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const uploadFile = async () => {
    if (!file) return alert("Please select a PDF first");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await axios.post("http://localhost:8000/upload", formData);
      navigate("/chat");
    } catch (err) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📄 Doc Chat AI</h1>
        <p style={styles.subtitle}>
          Upload your document and start chatting instantly
        </p>

        {/* Upload Box */}
        <label style={styles.uploadBox}>
          <input
            type="file"
            style={{ display: "none" }}
            onChange={(e) => setFile(e.target.files[0])}
          />

          <div>
            <p style={{ fontSize: "14px" }}>
              {file ? file.name : "Click to upload PDF"}
            </p>
          </div>
        </label>

        {/* Button */}
        <button style={styles.button} onClick={uploadFile}>
          {loading ? "Uploading..." : "Start Chat"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px",
    borderRadius: "16px",
    backdropFilter: "blur(15px)",
    textAlign: "center",
    width: "350px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },

  title: {
    color: "white",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#e0f2fe",
    fontSize: "14px",
    marginBottom: "25px",
  },

  uploadBox: {
    border: "2px dashed rgba(255,255,255,0.5)",
    padding: "25px",
    borderRadius: "10px",
    marginBottom: "20px",
    cursor: "pointer",
    color: "white",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};