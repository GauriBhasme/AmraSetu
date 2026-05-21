import { AudioLines } from "lucide-react";
const VoiceButton = () => {
  return (
    <button className="bg-[#1A1A1A] p-2 rounded-full hover:bg-orange-500 transition">
      <AudioLines />
    </button>
  );
};

export default VoiceButton;