import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { label: "Home", path: "/home" },
    { label: "Crop Diagnosis", path: "/crop-diagnosis" },
    { label: "Weather", path: "/weather" },
    { label: "Govt. Schemes", path: "/govt-schemes" },
  ];

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/home")}>
        <span className="text-3xl">🌱</span>
        <span className="text-xl font-bold text-green-700">KrishiMitra <span className="text-green-500">AI</span></span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
        {links.map((link, i) => (
          <span
            key={i}
            onClick={() => navigate(link.path)}
            className={`cursor-pointer pb-1 transition ${
              location.pathname === link.path
                ? "text-green-600 border-b-2 border-green-500"
                : "hover:text-green-600"
            }`}
          >
            {link.label}
          </span>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
          <span>🇮🇳</span>
          <span>Language</span>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition">
          Get Help →
        </button>
      </div>
    </nav>
  );
}