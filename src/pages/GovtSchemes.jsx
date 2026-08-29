import { useState } from "react";
import Navbar from "../components/Navbar";
import bgSignup from "../assets/bg-signup.png";

const ALL_SCHEMES = [
  {
    icon: "💰",
    title: "PM-Kisan",
    subtitle: "Pradhan Mantri Kisan Samman Nidhi",
    description: "Receive 6,000 per year as direct income support in three installments.",
    category: "Subsidies",
    link: "https://pmkisan.gov.in",
  },
  {
    icon: "🛡️",
    title: "PMFBY",
    subtitle: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance protection against natural calamities and crop loss.",
    category: "Insurance",
    link: "https://pmfby.gov.in",
  },
  {
    icon: "💳",
    title: "Kisan Credit Card",
    subtitle: "KCC Scheme",
    description: "Affordable credit for farmers at low interest rates for agricultural needs.",
    category: "Credit",
    link: "https://www.nabard.org",
  },
  {
    icon: "🌱",
    title: "Soil Health Card",
    subtitle: "Soil Health Card Scheme",
    description: "Get soil health cards with crop-wise nutrient and fertilizer recommendations.",
    category: "Subsidies",
    link: "https://soilhealth.dac.gov.in",
  },
  {
    icon: "💧",
    title: "PM Krishi Sinchai Yojana",
    subtitle: "PMKSY",
    description: "Water to every field — financial assistance for irrigation infrastructure.",
    category: "Irrigation",
    link: "https://pmksy.gov.in",
  },
  {
    icon: "🏪",
    title: "eNAM",
    subtitle: "National Agriculture Market",
    description: "Online trading platform for agricultural commodities across India.",
    category: "Market",
    link: "https://enam.gov.in",
  },
  {
    icon: "🚜",
    title: "SMAM",
    subtitle: "Sub-Mission on Agricultural Mechanization",
    description: "Subsidies on tractors and farm equipment for small and marginal farmers.",
    category: "Subsidies",
    link: "https://agrimachinery.nic.in",
  },
  {
    icon: "🌾",
    title: "PKVY",
    subtitle: "Paramparagat Krishi Vikas Yojana",
    description: "Support for organic farming with financial assistance up to 50,000 per hectare.",
    category: "Subsidies",
    link: "https://pgsindia-ncof.gov.in",
  },
  {
    icon: "🏦",
    title: "Agricultural Infrastructure Fund",
    subtitle: "AIF",
    description: "1 lakh crore financing for post-harvest management and farm assets.",
    category: "Credit",
    link: "https://agriinfra.dac.gov.in",
  },
  {
    icon: "☀️",
    title: "PM KUSUM",
    subtitle: "Pradhan Mantri Kisan Urja Suraksha",
    description: "Solar pumps and grid-connected solar power for farmers.",
    category: "Irrigation",
    link: "https://mnre.gov.in",
  },
  {
    icon: "🌿",
    title: "National Food Security Mission",
    subtitle: "NFSM",
    description: "Increase production of rice, wheat, pulses and coarse cereals.",
    category: "Subsidies",
    link: "https://nfsm.gov.in",
  },
  {
    icon: "🐄",
    title: "Rashtriya Gokul Mission",
    subtitle: "RGM",
    description: "Development of indigenous cattle breeds and dairy farming support.",
    category: "Subsidies",
    link: "https://dahd.nic.in",
  },
];

const CATEGORIES = ["All Schemes", "Subsidies", "Insurance", "Credit", "Irrigation", "Market"];

export default function GovtSchemes() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Schemes");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAI, setShowAI] = useState(false);

  const filteredSchemes = ALL_SCHEMES.filter((scheme) => {
    const matchesSearch =
      scheme.title.toLowerCase().includes(search.toLowerCase()) ||
      scheme.description.toLowerCase().includes(search.toLowerCase()) ||
      scheme.subtitle.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All Schemes" || scheme.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAIRecommend = async () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResponse("");
    try {
      const res = await fetch("https://krishimitra-backend-c19c.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message:
            "You are a government scheme advisor for Indian farmers. Based on the farmer situation below, recommend the most suitable government schemes from this list: " +
            ALL_SCHEMES.map((s) => s.title).join(", ") +
            ". Farmer situation: " +
            aiQuery +
            ". Give specific scheme names and explain why each is suitable. Keep it simple and practical.",
        }),
      });
      const data = await res.json();
      setAiResponse(data.reply);
    } catch (err) {
      setAiResponse("Error connecting to AI. Please try again!");
    }
    setAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section
        className="relative min-h-[400px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url(" + bgSignup + ")" }}
      >
        <div className="absolute inset-0 bg-white/75"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                Government Schemes
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Find and access agricultural benefits designed for Indian farmers.
              </p>
              <div className="bg-white rounded-2xl shadow-lg p-3 flex gap-3">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for schemes, subsidies, loans..."
                  className="flex-1 px-4 py-3 outline-none rounded-xl text-gray-700"
                />
                <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-xl font-semibold transition">
                  Search
                </button>
              </div>
              <div className="flex flex-wrap gap-3 mt-5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={
                      "px-4 py-2 rounded-full text-sm font-medium transition " +
                      (activeCategory === cat
                        ? "bg-green-700 text-white"
                        : "bg-white shadow hover:bg-green-50 text-gray-600")
                    }
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-72 h-72 bg-green-100 rounded-full flex items-center justify-center shadow-xl border-4 border-green-200">
                <span className="text-8xl">👨‍🌾</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-green-700 rounded-3xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">🤖 AI Scheme Advisor</h2>
              <p className="text-green-100 text-sm mt-1">
                Describe your situation and AI will recommend the best schemes!
              </p>
            </div>
            <button
              onClick={() => setShowAI(!showAI)}
              className="bg-white text-green-700 px-5 py-2 rounded-full font-semibold hover:bg-green-50 transition"
            >
              {showAI ? "Hide" : "Get AI Help"}
            </button>
          </div>
          {showAI && (
            <div className="mt-4">
              <textarea
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Example: I am a small farmer with 2 acres of land growing wheat in Punjab. I need financial help and crop insurance..."
                className="w-full bg-white/10 border border-white/30 rounded-2xl px-4 py-3 text-white placeholder-green-200 outline-none resize-none h-24"
              />
              <button
                onClick={handleAIRecommend}
                disabled={aiLoading}
                className="mt-3 bg-white text-green-700 px-6 py-3 rounded-xl font-bold hover:bg-green-50 transition disabled:opacity-50"
              >
                {aiLoading ? "AI is thinking..." : "Get Recommendations"}
              </button>
              {aiResponse && (
                <div className="mt-4 bg-white/10 rounded-2xl p-5 text-white text-sm leading-relaxed">
                  <p className="font-bold mb-2">AI Recommendations:</p>
                  {aiResponse}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {activeCategory}
            <span className="text-lg font-normal text-gray-500 ml-3">
              ({filteredSchemes.length} found)
            </span>
          </h2>
        </div>

        {filteredSchemes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No schemes found for your search</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Schemes");
              }}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{scheme.icon}</div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
                  {scheme.category}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-3">
                  {scheme.title}
                </h3>
                <p className="text-gray-500 text-sm mb-2">{scheme.subtitle}</p>
                <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                  {scheme.description}
                </p>
                <a
                  href={scheme.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-xl transition text-sm font-medium"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}