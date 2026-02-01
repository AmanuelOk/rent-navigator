import { useState } from "react";
import './agentChat.css'

export default function AgentChat() {
  const [messages, setMessages] = useState([
    { sender: "agent", text: "Hi! How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages(prev => [
      ...prev,
      { sender: "user", text: input }
    ]);
    setInput("");
  };

  return (
    <section className="agent-chat">
      <header className="chat-header">
        🤖 Agent Chat
      </header>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-bubble ${msg.sender}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </section>
  );
}
