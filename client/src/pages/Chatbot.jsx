import ChatbotSection from "./components/ChatbotSection";
export function Chatbot(){
    return(<ChatbotSection
          chatMessages={chatMessages}
          chatInput={chatInput}
          setChatInput={setChatInput}
          isTyping={isTyping}
          handleChatSubmit={handleChatSubmit}
          handleQuickChatQuery={handleQuickChatQuery}
        />)
}

