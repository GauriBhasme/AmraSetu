import { useState } from 'react';
const ChatHeader = () => {
  const [selectlanguage, setLanguage] = useState("en-IN");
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

        
        <select
        className="bg-orange-500 px-4 py-2 rounded-lg text-sm"
          value={selectedLanguage}
          onChange={(e) =>
            setSelectedLanguage(e.target.value)
          }
        >
          <option value="en-IN" selected>English</option>
          <option value="hi-IN">Hindi</option>
          <option value="mr-IN">Marathi</option>
        </select>

      </div>

    </div>
  );
};

export default ChatHeader;