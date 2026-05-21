import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedPrompts from "./SuggestedPrompts";
import EmptyState from "./EmptyState";
import { useState } from "react";


const ChatContainer = () => {
  const [message, setMessage] = useState("");
  const messages = [
    {
      sender: "bot",
      text: "Hi! I'm your AI guide for Amravati. Ask me anything about hospitals, food, events, schemes or local services.",
    },
  ];

  return (
    <div className="flex flex-col h-screen">
      
      <ChatHeader />

      <div className="flex-1 overflow-y-auto px-4 py-4">
        
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <ChatMessage
                key={index}
                sender={msg.sender}
                text={msg.text}
              />
            ))}
          </div>
        )}

        <SuggestedPrompts />
      </div>

      <ChatInput message={message} setMessage={setMessage}/>
    </div>
  );
};

export default ChatContainer;