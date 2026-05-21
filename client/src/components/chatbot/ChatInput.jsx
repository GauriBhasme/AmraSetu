import VoiceButton from "./VoiceButton";
const ChatInput = ({
  message,
  setMessage,
  sendMessage,
  selectedLanguage,
}) => {
  return (
    <div className="border-t border-gray-800 bg-black p-4">
      
      <div className="flex items-center gap-3 bg-[#111111] rounded-2xl px-4 py-3">
        
        <VoiceButton
          setMessage={setMessage}
          selectedLanguage={selectedLanguage}
        />

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask anything about Amravati..."
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
        />

        <button className="bg-orange-500 p-3 rounded-xl" onClick={sendMessage}>
          ➤
        </button>

      </div>

    </div>
  );
};

export default ChatInput;