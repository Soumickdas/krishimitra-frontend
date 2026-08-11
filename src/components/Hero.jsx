import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Mic, Square } from "lucide-react";

export default function Hero({ onOpenChat }) {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const navigate = useNavigate();
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const openWithMessage = () => {
    onOpenChat(message);
  };

  const handleMicClick = async (e) => {
    e.stopPropagation();

    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        // TODO: send audioBlob to your backend for speech-to-text, then feed
        // the transcribed text into onOpenChat(transcribedText)
        console.log("Recorded audio blob:", audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied or unavailable:", err);
    }
  };

  return (
    <div
      className="relative min-h-[520px] flex items-center bg-cover bg-center"
      style={{ backgroundImage: "url('/src/assets/bg-home.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 flex items-center justify-between gap-8">

        {/* Left Content */}
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Welcome to <span className="text-green-400">KrishiMitra AI</span>
          </h1>
          <p className="text-lg text-white font-medium mb-2">
            Your Multilingual AI-Powered Farming Assistant
          </p>
          <p className="text-white/80 text-sm mb-8">
            Get instant farming advice, disease diagnosis, weather updates, and government scheme information in your language.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-full flex items-center px-4 py-3 shadow-lg mb-3 max-w-md">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate("/crop-diagnosis");
              }}
              className="text-green-600 mr-3 hover:text-green-700 transition"
              title="Send crop photo for diagnosis"
            >
              <Camera size={20} />
            </button>
            <input
              type="text"
              placeholder="Speak or type your question..."
              className="flex-1 outline-none text-gray-600 text-sm bg-transparent cursor-pointer"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={openWithMessage}
              onClick={openWithMessage}
              onKeyDown={(e) => e.key === "Enter" && openWithMessage()}
              readOnly
            />
            <button
              onClick={handleMicClick}
              className={`rounded-full p-2 transition ${
                isRecording
                  ? "bg-red-500 hover:bg-red-600 animate-pulse"
                  : "bg-green-600 hover:bg-green-700"
              } text-white`}
              title={isRecording ? "Stop recording" : "Start voice input"}
            >
              {isRecording ? <Square size={16} /> : <Mic size={16} />}
            </button>
          </div>
        </div>

        {/* Right — Mascot */}
        <div className="hidden md:flex flex-col items-center">
          <div
            className="bg-white rounded-2xl px-4 py-2 text-sm text-gray-700 shadow-md mb-4 max-w-[200px] cursor-pointer hover:shadow-lg transition"
            onClick={() => onOpenChat()}
          >
            <span className="text-green-500 font-bold">●</span> Ask me about your crops or farming advice…
          </div>
          <div
            className="w-48 h-48 bg-green-100 rounded-full flex items-center justify-center text-8xl shadow-xl border-4 border-green-300 cursor-pointer hover:scale-105 transition"
            onClick={() => onOpenChat()}
          >
            🤖
          </div>
        </div>
      </div>
    </div>
  );
}