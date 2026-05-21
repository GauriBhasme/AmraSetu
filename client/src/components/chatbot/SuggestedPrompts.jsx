const prompts = [
  "Best hospitals near me",
  "Cheap food spots",
  "Events this weekend",
  "Government offices",
];

const SuggestedPrompts = () => {
  return (
    <div className="mt-8">
      
      <p className="text-gray-400 mb-4 text-center">
        Try asking:
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        
        {prompts.map((prompt, index) => (
          <button
            key={index}
            className="bg-[#1A1A1A] border border-gray-700 px-4 py-2 rounded-xl text-sm hover:border-orange-500 transition"
          >
            {prompt}
          </button>
        ))}

      </div>
    </div>
  );
};

export default SuggestedPrompts;