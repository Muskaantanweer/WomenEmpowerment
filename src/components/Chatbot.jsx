
import React, { useState } from "react";

function Chatbot() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! Welcome to SheRise AI Assistant. How can I help you today?"
    }
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    // Display user message
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      // Connect React with Express backend
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      // Display backend reply
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply || "No reply received."
        }
      ]);

    } catch (error) {
      console.error("Chatbot Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Unable to connect to server. Please try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">

      <div className="chatbot-header">
        <h2>SheRise AI Assistant</h2>
        <p>Your Women Empowerment Guide</p>
      </div>

      <div className="chatbot-messages">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.sender}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="chat-message bot">
            Thinking...
          </div>
        )}

      </div>

      <form
        className="chatbot-input"
        onSubmit={handleSend}
      >

        <input
          type="text"
          placeholder="Ask about scholarships, courses..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>

      </form>

    </div>
  );
}

export default Chatbot;

