import { AudioLines } from "lucide-react";
const VoiceButton = ({ setMessage }) => {

  //LOGIC FOR VOICE INPUT
  const startListening = () => {
    //Browser API for voice input
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";

    recognition.start();

    recognition.onstart = () => {
      console.log("Listening...");
    };

    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      console.log(transcript);

      setMessage(transcript);
    };

    recognition.onerror = (event) => {
      console.log(event.error);
    };
  };


  return (
    <button
    onClick={startListening} 
    className="bg-[#1A1A1A] p-2 rounded-full hover:bg-orange-500 transition"
    >
      <AudioLines />
    </button>
  );
};

export default VoiceButton;