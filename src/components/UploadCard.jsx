import { FiUploadCloud } from "react-icons/fi";

function UploadCard() {
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: "50px", marginBottom: "80px" }}>
      <div style={{ width: "800px", background: "#ffffff", borderRadius: "30px", padding: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", textAlign: "center" }}>
        <h2 style={{ color: "#2d5a27", fontSize: "36px", marginBottom: "10px" }}>Upload Crop Photo</h2>
        <p style={{ color: "#666", fontSize: "20px", marginBottom: "35px" }}>
          AI will instantly diagnose diseases and suggest treatments.
        </p>
        <div style={{ border: "3px dashed #8ab884", borderRadius: "20px", padding: "60px", background: "#f9fcf7" }}>
          <FiUploadCloud size={70} color="#5b8c51" />
          <h3 style={{ marginTop: "20px", color: "#2d5a27" }}>Drag & Drop your image</h3>
          <p style={{ color: "#777", marginTop: "10px" }}>or click the button below</p>
          <button style={{ marginTop: "30px", background: "#6b9369", color: "white", border: "none", padding: "16px 35px", borderRadius: "15px", fontSize: "20px", cursor: "pointer" }}>
            Upload Crop Photo
          </button>
          <p style={{ marginTop: "20px", color: "#999", fontSize: "16px" }}>Supported formats: JPG • PNG • JPEG</p>
        </div>
      </div>
    </div>
  );
}

export default UploadCard;