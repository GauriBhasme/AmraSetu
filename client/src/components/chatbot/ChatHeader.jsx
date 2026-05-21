const ChatHeader = () => {
  return (
    <div className="border-b border-gray-800 p-4 bg-[#111111]">
      
      <div className="flex items-center justify-between">
        
        <div>
          <h1 className="text-xl font-bold text-orange-500">
            AI Assistant
          </h1>

          <p className="text-sm text-gray-400">
            Always here to help
          </p>
        </div>

        <button className="bg-orange-500 px-4 py-2 rounded-lg text-sm">
          English
        </button>

      </div>

    </div>
  );
};

export default ChatHeader;