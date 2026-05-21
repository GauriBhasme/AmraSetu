import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedPrompts from "./SuggestedPrompts";
import EmptyState from "./EmptyState";
import { useState } from "react";
import axios from "axios";


const ChatContainer = () => {
  //for dynamic chat rendering
  // for dynamic chat rendering
const [messages, setMessages] = useState([
  {
    sender: "bot",
    text: "Hi! I'm your AI guide for Amravati. Ask me anything about hospitals, food, events, schemes or local services.",
  },
]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  //For language Selection
  const [selectedLanguage, setSelectedLanguage] =
    useState("en-IN");
  // const messages = [
  //   {
  //     sender: "bot",
  //     text: "Hi! I'm your AI guide for Amravati. Ask me anything about hospitals, food, events, schemes or local services.",
  //   },
  // ];

  
  // SEND MESSAGE FUNCTION

  const sendMessage = async () => {
    if (!message.trim()) return;
    // USER MESSAGE OBJECT
    const userMessage = {
      sender: "user",
      text: message,
    };
    // SHOW USER MESSAGE IMMEDIATELY
    setMessages((prev) => [...prev, userMessage]);
    // CLEAR INPUT
    setMessage("");
    try {
      setLoading(true);
      // API CALL
      const response = await axios.post(
        "http://localhost:5000/api/chat",
        {
          message,
          language: selectedLanguage,
        }
      );
      // BOT RESPONSE
      const botMessage = {
        sender: "bot",
        text: response.data.reply,
      };
      // ADD BOT MESSAGE
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-col h-screen">
      
      <ChatHeader
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
      />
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

      <ChatInput
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
        selectedLanguage={selectedLanguage}
      />
    </div>
  );
};

export default ChatContainer;