function RecentDiagnosis() {
  const cards = [
    { title: "Tomato Leaf", status: "Early Blight", color: "#f9e3b3", emoji: "🍅" },
    { title: "Rice Plant", status: "Healthy", color: "#d8f5d2", emoji: "🌾" },
    { title: "Potato Leaf", status: "Late Blight", color: "#f9d3d3", emoji: "🥔" },
    { title: "Corn Plant", status: "Healthy", color: "#d8f5d2", emoji: "🌽" },
  ];

  return (
    <div style={{ background: "#f7f3e8", padding: "80px 70px" }}>
      <h2 style={{ fontSize: "42px", color: "#2d5a27", marginBottom: "40px" }}>Recent Diagnoses</h2>
      <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "space-between" }}>
        {cards.map((card, index) => (
          <div key={index} style={{ width: "280px", background: "#ffffff", borderRadius: "25px", overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,.08)" }}>
            <div style={{ height: "180px", background: card.color, display: "flex", justifyContent: "center", alignItems: "center", fontSize: "70px" }}>
              {card.emoji}
            </div>
            <div style={{ padding: "20px" }}>
              <h3 style={{ margin: "0", color: "#2d5a27", fontSize: "24px" }}>{card.title}</h3>
              <p style={{ marginTop: "10px", color: "#666", fontSize: "18px" }}>{card.status}</p>
              <button style={{ marginTop: "20px", width: "100%", padding: "12px", border: "none", borderRadius: "12px", background: "#6d9168", color: "white", fontSize: "18px", cursor: "pointer" }}>
                View Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentDiagnosis;