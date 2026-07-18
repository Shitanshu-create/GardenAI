import React, { useState } from "react";

const commonPests = [
  {
    id: 1, icon: "🐛", name: "Aphids",
    dmg: "Suck sap from stems and leaves, cause curling and yellowing.",
    organic: ["Blast with strong water jet", "Introduce ladybugs or lacewings", "Spray neem oil every 5–7 days"],
    chemical: "Insecticidal soap or pyrethrin as last resort.",
    prevention: "Avoid excess nitrogen fertilizer (aphids love lush growth). Plant dill nearby to attract aphid predators.",
    level: "Easy to control",
    levelColor: "#2e7d32",
  },
  {
    id: 2, icon: "🐌", name: "Slugs & Snails",
    dmg: "Chew irregular holes in leaves and fruits overnight. Love moisture.",
    organic: ["Beer traps (shallow containers of beer)", "Copper tape barriers around pots", "Hand-pick at night with a flashlight"],
    chemical: "Iron phosphate pellets (pet-safe organic option).",
    prevention: "Reduce mulch near plant bases. Water in the morning so soil surface dries by evening.",
    level: "Moderate",
    levelColor: "#f57f17",
  },
  {
    id: 3, icon: "🦟", name: "Whiteflies",
    dmg: "Tiny white flies under leaves. Cause yellowing, sticky residue, and transmit viruses.",
    organic: ["Yellow sticky traps", "Neem oil spray weekly", "Introduce Encarsia wasps for biocontrol"],
    chemical: "Pyrethrin-based spray. Rotate products to prevent resistance.",
    prevention: "Avoid overcrowding plants. Inspect new plants thoroughly before adding to garden.",
    level: "Moderate",
    levelColor: "#f57f17",
  },
  {
    id: 4, icon: "🐜", name: "Fungus Gnats",
    dmg: "Larvae destroy roots of seedlings and houseplants. Adults spread fungal spores.",
    organic: ["Let top 2 inches of soil dry between waterings", "Yellow sticky traps", "Apply Bacillus thuringiensis israelensis (BTi) to soil"],
    chemical: "Systemic soil drench with imidacloprid for severe infestations.",
    prevention: "Always use well-draining soil. Avoid overwatering. Sterilize old pots before reuse.",
    level: "Easy to control",
    levelColor: "#2e7d32",
  },
  {
    id: 5, icon: "🐞", name: "Spider Mites",
    dmg: "Microscopic. Cause yellow stippling on leaves. Fine webs under leaves in hot, dry conditions.",
    organic: ["Increase humidity (mites hate moisture)", "Spray with water daily", "Neem oil or insecticidal soap spray"],
    chemical: "Miticide spray. Rotate between 2–3 types to avoid resistance.",
    prevention: "Keep plants well-watered during hot spells. Spider mites thrive in drought stress.",
    level: "Hard to eradicate",
    levelColor: "#c62828",
  },
  {
    id: 6, icon: "🐛", name: "Caterpillars / Hornworms",
    dmg: "Large chewing damage to leaves and fruit. Tomato hornworms can defoliate a plant overnight.",
    organic: ["Hand-pick (look for frass/droppings first)", "Spray Bacillus thuringiensis (Bt) on leaves", "Encourage parasitic wasps with dill and fennel"],
    chemical: "Spinosad spray (organic-certified) is very effective.",
    prevention: "Check plants twice a week. Look under leaves. Row covers protect young plants.",
    level: "Moderate",
    levelColor: "#f57f17",
  },
];

const diseases = [
  { icon: "⚪", name: "Powdery Mildew", symptoms: "White powdery coating on leaves", cure: "Baking soda spray (1 tsp/L water) or neem oil. Improve airflow." },
  { icon: "🟫", name: "Black Spot (Blight)", symptoms: "Dark spots on leaves, rapid defoliation", cure: "Remove infected leaves. Copper-based fungicide. Avoid overhead watering." },
  { icon: "🍅", name: "Blossom-End Rot", symptoms: "Dark sunken patch on tomato/pepper base", cure: "Not a disease — calcium deficiency from inconsistent watering. Water deeply & evenly." },
  { icon: "🟤", name: "Root Rot", symptoms: "Wilting despite wet soil, brown mushy roots", cure: "Improve drainage. Remove infected roots. Drench with hydrogen peroxide solution." },
  { icon: "🌫️", name: "Damping Off", symptoms: "Seedlings collapse at soil level", cure: "Use sterile seed-starting mix. Avoid overwatering. Use a fan for airflow." },
  { icon: "🍃", name: "Leaf Curl Virus", symptoms: "Distorted, upward-curling leaves", cure: "No cure. Remove infected plants immediately. Control aphids and whiteflies (vectors)." },
];

const ipmSteps = [
  { step: "1. Monitor", desc: "Scout your garden 2–3x/week. Catch infestations early before they explode in population." },
  { step: "2. Identify", desc: "Correctly identify the pest or disease before treating. Wrong treatments waste money and harm beneficial insects." },
  { step: "3. Prevent", desc: "Use companion planting, crop rotation, resistant varieties, and clean tools to stop problems before they start." },
  { step: "4. Cultural Controls", desc: "Adjust watering, spacing, pruning, and timing to make the environment less hospitable for pests." },
  { step: "5. Biological Controls", desc: "Release or attract beneficial insects (ladybugs, lacewings, parasitic wasps). Use Bt bacteria for caterpillars." },
  { step: "6. Organic Sprays", desc: "Use neem oil, insecticidal soap, copper fungicides, or diatomaceous earth as a targeted intervention." },
  { step: "7. Chemical Controls (Last Resort)", desc: "Only use synthetic pesticides if all else fails. Choose the most targeted product to minimize harm to beneficial insects and pollinators." },
];

const beneficialInsects = [
  { icon: "🐞", name: "Ladybug", eats: "Aphids, mites, whiteflies, scale insects", attract: "Dill, fennel, yarrow, marigolds" },
  { icon: "🦋", name: "Lacewing (larvae)", eats: "Aphids, thrips, whiteflies, caterpillar eggs", attract: "Angelica, coriander, sweet alyssum" },
  { icon: "🐝", name: "Parasitic Wasp", eats: "Caterpillars, aphids, hornworms (parasitizes them)", attract: "Dill, parsley, fennel, chamomile" },
  { icon: "🪲", name: "Ground Beetle", eats: "Slugs, caterpillars, soil grubs", attract: "Ground cover plants, mulch layers for shelter" },
];

const PestControlSection = () => {
  const [openCards, setOpenCards] = useState([]);

  const toggleCard = (id) => {
    setOpenCards((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isOpen = (id) => openCards.includes(id);

  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>

      {/* Header */}
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#e53935" }}>
          <span>🐛</span>
        </div>
        <div>
          <h2>Integrated Pest Management (IPM)</h2>
          <p>Don't reach for chemicals first. Use a balanced ecosystem approach to manage garden pests organically and effectively.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="compost-stats-row" style={{ marginBottom: "2rem" }}>
        {[
          { icon: "🔍", value: "Scout 3×", label: "Per week" },
          { icon: "🐞", value: "70%", label: "Pests controlled biologically" },
          { icon: "🌿", value: "Neem Oil", label: "Top organic spray" },
          { icon: "⚠️", value: "Last Resort", label: "Chemical pesticides" },
          { icon: "🌻", value: "Companion", label: "Planting deters pests" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ color: "#c62828" }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* IPM Steps */}
      <h3 style={{ color: "#b71c1c", marginBottom: "1rem" }}>🧠 The IPM Framework (Step by Step)</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {ipmSteps.map((s, i) => (
          <div key={i} style={{ background: "white", border: "1px solid #ffcdd2", borderRadius: "0.8rem", padding: "1rem", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ background: "#ffebee", color: "#c62828", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "0.5rem", fontSize: "0.8rem" }}>{s.step}</span>
            <p style={{ fontSize: "0.82rem", color: "#424242", margin: "0.6rem 0 0" }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Common Pests (Interactive) */}
      <h3 style={{ color: "#b71c1c", marginBottom: "1rem" }}>🐛 Common Garden Pests & How to Fight Them</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", marginBottom: "2rem" }}>
        {commonPests.map((pest) => (
          <div
            key={pest.id}
            onClick={() => toggleCard(pest.id)}
            style={{
              background: isOpen(pest.id) ? "#fff5f5" : "white",
              border: `2px solid ${isOpen(pest.id) ? "#e53935" : "#ffcdd2"}`,
              borderRadius: "1rem", padding: "1.2rem", cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              transform: isOpen(pest.id) ? "translateY(-3px)" : "none",
              boxShadow: isOpen(pest.id) ? "0 4px 16px #ffcdd2" : "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.4rem" }}>{pest.icon}</div>
            <h4 style={{ color: "#c62828", margin: "0 0 0.3rem" }}>{pest.name}</h4>
            <span style={{ background: `${pest.levelColor}22`, color: pest.levelColor, padding: "0.1rem 0.5rem", borderRadius: "0.5rem", fontSize: "0.7rem", fontWeight: 600 }}>{pest.level}</span>
            {isOpen(pest.id) ? (
              <div style={{ marginTop: "0.8rem", borderTop: "1px solid #ffcdd2", paddingTop: "0.8rem" }}>
                <p style={{ fontSize: "0.78rem", color: "#c62828", fontWeight: 600, margin: "0 0 0.2rem" }}>💥 Damage:</p>
                <p style={{ fontSize: "0.78rem", color: "#424242", margin: "0 0 0.6rem" }}>{pest.dmg}</p>
                <p style={{ fontSize: "0.78rem", color: "#2e7d32", fontWeight: 600, margin: "0 0 0.2rem" }}>🌿 Organic Controls:</p>
                <ul style={{ paddingLeft: "1rem", margin: "0 0 0.6rem", fontSize: "0.76rem", color: "#424242" }}>
                  {pest.organic.map((o) => <li key={o}>{o}</li>)}
                </ul>
                <p style={{ fontSize: "0.76rem", color: "#e65100", margin: "0 0 0.5rem" }}><strong>⚗️ Chemical Option:</strong> {pest.chemical}</p>
                <p style={{ fontSize: "0.76rem", color: "#1565c0", fontStyle: "italic" }}>🛡️ Prevention: {pest.prevention}</p>
              </div>
            ) : (
              <p style={{ fontSize: "0.72rem", color: "#9e9e9e", margin: "0.4rem 0 0" }}>Click for treatment guide ↓</p>
            )}
          </div>
        ))}
      </div>

      {/* Common Diseases */}
      <h3 style={{ color: "#b71c1c", marginBottom: "1rem" }}>🍄 Common Plant Diseases</h3>
      <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
          <thead>
            <tr style={{ background: "#ffebee" }}>
              {["Disease", "Symptoms", "Treatment"].map((h) => (
                <th key={h} style={{ padding: "0.8rem", textAlign: "left", color: "#b71c1c", borderBottom: "2px solid #ffcdd2" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {diseases.map((d, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#fff8f8" }}>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #ffebee", fontWeight: 600 }}>{d.icon} {d.name}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #ffebee", color: "#555" }}>{d.symptoms}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #ffebee", color: "#424242" }}>{d.cure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Beneficial Insects */}
      <h3 style={{ color: "#b71c1c", marginBottom: "1rem" }}>🦋 Beneficial Insects to Attract</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        {beneficialInsects.map((b, i) => (
          <div key={i} style={{ background: "#f9fbe7", border: "1px solid #c5e1a5", borderRadius: "0.8rem", padding: "1rem" }}>
            <span style={{ fontSize: "1.8rem" }}>{b.icon}</span>
            <h4 style={{ color: "#33691e", margin: "0.4rem 0 0.2rem", fontSize: "0.9rem" }}>{b.name}</h4>
            <p style={{ fontSize: "0.78rem", color: "#424242", margin: "0 0 0.3rem" }}><strong>Eats:</strong> {b.eats}</p>
            <p style={{ fontSize: "0.78rem", color: "#558b2f", margin: 0 }}>🌱 <strong>Attract with:</strong> {b.attract}</p>
          </div>
        ))}
      </div>

      {/* Tip Banner */}
      <div className="compost-tip-box" style={{ background: "#ffebee", borderColor: "#ef9a9a" }}>
        <i className="fas fa-exclamation-triangle" style={{ color: "#c62828" }}></i>
        <span style={{ color: "#7f0000" }}><strong>Never spray pesticides on open flowers!</strong> This kills pollinators like bees and butterflies. If you must spray, do it in the evening when pollinators are not active.</span>
      </div>
    </div>
  );
};

export default PestControlSection;
