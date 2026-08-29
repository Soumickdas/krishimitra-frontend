import { useState, useRef, useEffect } from "react";
import { X, Send, Plus, Camera, Globe, ChevronLeft } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी (Hindi)" },
  { code: "bn", label: "বাংলা (Bengali)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "te", label: "తెలుగు (Telugu)" },
  { code: "mr", label: "मराठी (Marathi)" },
  { code: "pa", label: "ਪੰਜਾਬੀ (Punjabi)" },
  { code: "gu", label: "ગુજરાતી (Gujarati)" },
  { code: "kn", label: "ಕನ್ನಡ (Kannada)" },
  { code: "ml", label: "മലയാളം (Malayalam)" },
  { code: "or", label: "ଓଡ଼ିଆ (Odia)" },
  { code: "as", label: "অসমীয়া (Assamese)" },
];

export default function ChatModal({ isOpen, onClose, initialMessage = "" }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "नमस्ते! (Namaste!) किसान भाइयों स्वागत है! Hello, welcome farmer! How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuView, setMenuView] = useState("main"); // "main" | "language"
  const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0]);
  const scrollRef = useRef(null);
  const fileInputRef = useRef(null);

  // Set input text whenever the modal opens with a seed message
  useEffect(() => {
    if (isOpen) setInput(initialMessage);
  }, [isOpen, initialMessage]);

  // Auto-send if the modal opened with a non-empty seed message
  useEffect(() => {
    if (isOpen && initialMessage.trim()) {
      const timer = setTimeout(() => {
        sendMessage(initialMessage);
      }, 300);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isOpen) return null;

  const sendMessage = async (overrideText) => {
    const textToSend = (overrideText ?? input).trim();
    if (!textToSend) return;

    const userMsg = { role: "user", content: textToSend };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(
        "://krishimitra-backend-c19c.onrender.com/api/chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userMsg.content,
            history: updated.map(({ role, content }) => ({ role, content })),
            language: selectedLanguage.code,
          }),
        },
      );
      const data = await res.json();
      setMessages([...updated, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...updated,
        {
          role: "assistant",
          content: "⚠️ Could not reach KrishiMitra. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoClick = () => {
    setMenuOpen(false);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // TODO: upload `file` to your backend's crop-diagnosis endpoint
    console.log("Selected photo:", file);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: `📷 Uploaded photo: ${file.name}` },
    ]);
    e.target.value = "";
  };

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    setMenuOpen(false);
    setMenuView("main");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full sm:w-[420px] sm:rounded-2xl rounded-t-2xl bg-white shadow-2xl flex flex-col h-[80vh] sm:h-[600px] overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-green-600 text-white">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌾</span>
            <div>
              <p className="font-semibold leading-tight">KrishiMitra AI</p>
              <p className="text-xs text-green-100">{selectedLanguage.label}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-green-700 transition"
            aria-label="Close chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-green-600 text-white ml-auto rounded-br-sm"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
              }`}
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-2.5 max-w-[60%] text-sm text-gray-400">
              KrishiMitra is typing…
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Popup menu (Add Photo / Language) */}
        {menuOpen && (
          <>
            <div
              className="absolute inset-0 z-10"
              onClick={() => {
                setMenuOpen(false);
                setMenuView("main");
              }}
            />
            <div className="absolute bottom-16 left-3 z-20 w-64 bg-gray-900 text-white rounded-2xl shadow-2xl overflow-hidden">
              {menuView === "main" && (
                <div className="py-2">
                  <button
                    onClick={handlePhotoClick}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition text-sm"
                  >
                    <Camera size={18} />
                    Add Photo / Take Picture
                  </button>
                  <button
                    onClick={() => setMenuView("language")}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800 transition text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <Globe size={18} />
                      Language
                    </span>
                    <span className="text-gray-400 text-xs">
                      {selectedLanguage.label}
                    </span>
                  </button>
                </div>
              )}

              {menuView === "language" && (
                <div className="py-2 max-h-72 overflow-y-auto">
                  <button
                    onClick={() => setMenuView("main")}
                    className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-gray-800 transition text-sm text-gray-300 border-b border-gray-700 mb-1"
                  >
                    <ChevronLeft size={16} />
                    Back
                  </button>
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageSelect(lang)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-800 transition text-sm ${
                        selectedLanguage.code === lang.code
                          ? "text-green-400"
                          : "text-white"
                      }`}
                    >
                      {lang.label}
                      {selectedLanguage.code === lang.code && <span>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Hidden file input for photo capture/upload */}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Input bar */}
        <div className="border-t border-gray-200 p-3 flex items-center gap-2 bg-white relative">
          <button
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setMenuView("main");
            }}
            className={`p-2.5 rounded-full transition ${
              menuOpen
                ? "bg-gray-200 text-gray-800"
                : "text-gray-500 hover:bg-gray-100"
            }`}
            title="More options"
          >
            <Plus size={20} />
          </button>
          <input
            className="flex-1 border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask about crops, weather, schemes…"
            autoFocus
          />
          <button
            onClick={() => sendMessage()}
            className="p-2.5 rounded-full bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-50"
            disabled={loading}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
