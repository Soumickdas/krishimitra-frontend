function Footer() {
  return (
    <footer style={{ background: "#2d5a27", color: "white", padding: "60px 80px", marginTop: "80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        <div>
          <h2 style={{ fontSize: "36px", marginBottom: "15px" }}>🌱 KrishiMitra AI</h2>
          <p style={{ width: "350px", lineHeight: "28px", color: "#d9e8d6" }}>
            AI-powered farming assistant helping farmers diagnose crop diseases, check weather, and discover government schemes.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Crop Diagnosis</p>
          <p>Weather</p>
          <p>Govt. Schemes</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>support@krishimitra.ai</p>
          <p>+91 9876543210</p>
          <p>India</p>
        </div>
      </div>
      <hr style={{ marginTop: "40px", marginBottom: "20px", borderColor: "rgba(255,255,255,.2)" }} />
      <p style={{ textAlign: "center", color: "#d9e8d6" }}>© 2025 KrishiMitra AI. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;