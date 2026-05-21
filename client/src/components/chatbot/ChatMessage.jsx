const ChatMessage = ({ sender, text }) => {
  const isBot = sender === "bot";

  return (
    <div
      className={`flex ${
        isBot ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isBot
            ? "bg-[#1A1A1A] text-white"
            : "bg-orange-500 text-white"
        }`}
      >
        <p className="text-sm leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

export default ChatMessage;