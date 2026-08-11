import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import ChatModal from "../components/ChatModal";
import { useNavigate } from "react-router-dom";

const features = [
  { icon: "🔍", title: "Crop Diagnosis", description: "Detect crop diseases early", bgColor: "bg-yellow-100", path: "/crop-diagnosis" },
  { icon: "⛅", title: "Weather Updates", description: "Get daily weather forecasts", bgColor: "bg-blue-100", path: "/weather" },
  { icon: "💰", title: "Govt. Schemes", description: "Discover agricultural benefits", bgColor: "bg-green-100", path: "/govt-schemes" },
];

export default function Home() {
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeed, setChatSeed] = useState("");

  const openChat = (seedText = "") => {
    setChatSeed(seedText);
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero onOpenChat={openChat} />
      <div className="max-w-5xl mx-auto px-8 py-14">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          How Can I Help You Today?
        </h2>
        <div className="flex flex-wrap justify-center gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => f.path && navigate(f.path)}
              className={f.path ? "cursor-pointer" : ""}
            >
              <FeatureCard {...f} />
            </div>
          ))}
        </div>
      </div>

      <ChatModal
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        initialMessage={chatSeed}
      />
    </div>
  );
}