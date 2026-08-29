import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bg from "../assets/bg-home.png";

function CropDiagnosis() {
  const [image, setImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [mimeType, setMimeType] = useState(null);
  const [diagnosis, setDiagnosis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleImageUpload = (file) => {
    if (!file) return;
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result.split(",")[1];
      setImageBase64(base64);
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleImageUpload(file);
  };

  const handleDiagnose = async () => {
    if (!imageBase64) return;
    setLoading(true);
    setDiagnosis(null);

    try {
      const res = await fetch("https://krishimitra-backend-c19c.onrender.com/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBase64, mimeType }),
      });
      const data = await res.json();
      setDiagnosis(data.diagnosis);
    } catch (err) {
      setDiagnosis("❌ Error analyzing image. Please try again!");
    }
    setLoading(false);
  };

  const formatDiagnosis = (text) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return <p key={i} className="font-bold text-green-700 mt-3 text-base">{line.replace(/\*\*/g, "")}</p>;
      }
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <p key={i} className="text-gray-700 text-sm mt-1">
            {parts.map((part, j) =>
              j % 2 === 1 ? <strong key={j} className="text-green-700">{part}</strong> : part
            )}
          </p>
        );
      }
      if (line.trim() === "") return <br key={i} />;
      return <p key={i} className="text-gray-700 text-sm mt-1">{line}</p>;
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div style={{ minHeight: "100vh", width: "100%", backgroundColor: "rgba(0,0,0,0.4)" }}>
        <Navbar />

        <div className="max-w-4xl mx-auto px-6 py-10">
          <h1 className="text-3xl font-bold text-white mb-2">🌿 Crop Diagnosis</h1>
          <p className="text-white/80 mb-8">Upload a photo of your crop and our AI will diagnose diseases instantly!</p>

          {/* Upload Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
            <h2 className="text-2xl font-bold text-green-700 mb-2 text-center">Upload Crop Photo</h2>
            <p className="text-gray-500 text-center mb-6">AI will instantly diagnose diseases and suggest treatments</p>

            {/* Drop Zone */}
            <div
              className={`border-3 border-dashed rounded-2xl p-10 text-center transition cursor-pointer ${
                dragOver ? "border-green-500 bg-green-50" : "border-green-300 bg-gray-50"
              }`}
              style={{ border: "3px dashed #8ab884" }}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onClick={() => document.getElementById("fileInput").click()}
            >
              {image ? (
                <div>
                  <img src={image} alt="Uploaded crop" className="max-h-64 mx-auto rounded-xl mb-4 object-contain" />
                  <p className="text-green-600 font-medium">✅ Image uploaded! Click Diagnose below.</p>
                </div>
              ) : (
                <div>
                  <div className="text-6xl mb-4">📸</div>
                  <h3 className="text-green-700 font-bold text-lg mb-2">Drag & Drop your image</h3>
                  <p className="text-gray-500 mb-4">or click to browse</p>
                  <p className="text-gray-400 text-sm">Supported formats: JPG • PNG • JPEG</p>
                </div>
              )}
            </div>

            <input
              id="fileInput"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files[0])}
            />

            <div className="flex gap-3 mt-6 justify-center">
              <button
                onClick={() => document.getElementById("fileInput").click()}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium transition"
              >
                📁 Choose File
              </button>
              {image && (
                <button
                  onClick={handleDiagnose}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold transition disabled:opacity-50"
                >
                  {loading ? "🔍 Analyzing..." : "🔍 Diagnose Now"}
                </button>
              )}
              {image && (
                <button
                  onClick={() => { setImage(null); setImageBase64(null); setDiagnosis(null); }}
                  className="bg-red-100 hover:bg-red-200 text-red-600 px-6 py-3 rounded-xl font-medium transition"
                >
                  🗑️ Clear
                </button>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
              <div className="text-5xl mb-4 animate-bounce">🔬</div>
              <p className="text-green-700 font-bold text-lg">Analyzing your crop image...</p>
              <p className="text-gray-500 text-sm mt-2">Our AI is examining the image for diseases</p>
            </div>
          )}

          {/* Diagnosis Result */}
          {diagnosis && !loading && (
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                🌾 Diagnosis Report
              </h2>
              <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                {formatDiagnosis(diagnosis)}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => { setImage(null); setImageBase64(null); setDiagnosis(null); }}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition"
                >
                  🔄 Diagnose Another
                </button>
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default CropDiagnosis;