import { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../Services/plant.api";

const suggestions = [
  "How do I grow tomatoes in a small space?",
  "When should I water my roses?",
  "What's the best soil for herbs?",
  "How to prevent aphids organically?",
  "Which vegetables grow in shade?",
  "How to start composting at home?",
];

const ChatPage = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! 🌱 I'm your Garden Guru AI assistant. Ask me anything about plants, gardening, soil, pests, seasons, or composting. I'm here to help your garden thrive!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMessage = { role: "user", content: msg };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const history = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const data = await sendChatMessage({ message: msg, history });
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I couldn't process that request. Please try again. 🌿" },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="chat-page">
      <div className="chat-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <i className="fas fa-robot" style={{ fontSize: "2.5rem", color: "rgba(255,255,255,0.9)" }}></i>
            <div>
              <h1>AI Garden Assistant</h1>
              <p>Ask anything about plants, gardening, pests, or soil</p>
            </div>
          </div>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble ${msg.role}`}>
              {msg.role === "assistant" && (
                <div className="chat-avatar">
                  <i className="fas fa-seedling"></i>
                </div>
              )}
              <div className="chat-bubble-content">
                <div className="chat-bubble-text">{msg.content}</div>
              </div>
              {msg.role === "user" && (
                <div className="chat-avatar user">
                  <i className="fas fa-user"></i>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="chat-bubble assistant">
              <div className="chat-avatar">
                <i className="fas fa-seedling"></i>
              </div>
              <div className="chat-bubble-content">
                <div className="chat-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="chat-suggestions">
            <p style={{ fontSize: "0.78rem", color: "#6b8c5c", fontWeight: 600, marginBottom: "0.6rem" }}>
              <i className="fas fa-lightbulb" style={{ marginRight: "0.3rem" }}></i> Try asking:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {suggestions.map((s, i) => (
                <button key={i} className="chat-suggestion-chip" onClick={() => handleSend(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="chat-input-bar">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask about plants, soil, pests, composting…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={loading}
          />
          <button className="chat-send-btn" onClick={() => handleSend()} disabled={loading || !input.trim()}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
