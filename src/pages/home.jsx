import { useState, useEffect, useRef } from "react";
import { chatWithPDF } from "../services/api";

function Home({ sessionId }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  // auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage = { role: "user", text: question };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");

    setLoading(true);

    try {
      const res = await chatWithPDF(question, sessionId);

      const botMessage = {
        role: "bot",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, botMessage]);
      //   setQuestion("");
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error: backend not responding" },
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      {/* small style block sirf loading-dots animation ke liye,
          baaki sab inline CSS hi hai */}
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>

      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}> DSA RAG Chat</h2>
          <p style={styles.headerSubtitle}>
            Get answers directly from your DSA notes
          </p>
        </div>

        <div style={styles.chatBox}>
          {messages.length === 0 && !loading && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>💬</div>
              <p style={styles.emptyText}>
                Ask anything related to DSA — arrays, sorting, heaps...
              </p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.messageRow,
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.message,
                  background:
                    msg.role === "user"
                      ? "linear-gradient(135deg, #2563eb, #3b82f6)"
                      : "#1e293b",
                  borderBottomRightRadius: msg.role === "user" ? "4px" : "16px",
                  borderBottomLeftRadius: msg.role === "user" ? "16px" : "4px",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.messageRow, justifyContent: "flex-start" }}>
              <div
                style={{
                  ...styles.message,
                  background: "#1e293b",
                  display: "flex",
                  gap: "5px",
                }}
              >
                <span style={{ ...styles.dot, animationDelay: "0s" }} />
                <span style={{ ...styles.dot, animationDelay: "0.15s" }} />
                <span style={{ ...styles.dot, animationDelay: "0.3s" }} />
              </div>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        <div style={styles.inputBox}>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything from PDF..."
            style={styles.input}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />

          <button onClick={handleSend} style={styles.button}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #0f172a, #111827 60%, #0f172a)",
    display: "flex",
    justifyContent: "center",
    padding: "24px 16px",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
  },

  container: {
    width: "100%",
    maxWidth: "820px",
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 48px)",
    background: "#111827",
    borderRadius: "18px",
    border: "1px solid #1f2937",
    boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
    overflow: "hidden",
  },

  header: {
    padding: "20px 24px",
    borderBottom: "1px solid #1f2937",
    background: "linear-gradient(135deg, #1e293b, #111827)",
  },

  headerTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 700,
    color: "#f8fafc",
  },

  headerSubtitle: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#94a3b8",
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "20px",
  },

  emptyState: {
    margin: "auto",
    textAlign: "center",
    color: "#64748b",
  },

  emptyIcon: {
    fontSize: "32px",
    marginBottom: "8px",
  },

  emptyText: {
    fontSize: "14px",
    maxWidth: "260px",
    margin: "0 auto",
  },

  messageRow: {
    display: "flex",
    width: "100%",
  },

  message: {
    padding: "12px 16px",
    borderRadius: "16px",
    maxWidth: "72%",
    color: "#f1f5f9",
    fontSize: "14.5px",
    lineHeight: 1.5,
    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },

  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#94a3b8",
    display: "inline-block",
    animation: "bounce 1.2s infinite",
  },

  inputBox: {
    display: "flex",
    gap: "10px",
    padding: "16px 20px",
    borderTop: "1px solid #1f2937",
    background: "#0f172a",
  },

  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1px solid #334155",
    outline: "none",
    background: "#1e293b",
    color: "#f1f5f9",
    fontSize: "14.5px",
  },

  button: {
    padding: "12px 24px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    color: "white",
    fontWeight: 600,
    fontSize: "14.5px",
  },
};

export default Home;
