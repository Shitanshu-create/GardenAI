import { useState } from "react";

const CompostMethodCard = ({ method }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`compost-method-card${expanded ? " expanded" : ""}`}>
      <div className="compost-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="compost-card-icon" style={{ background: method.iconBg }}>
          <span style={{ fontSize: "1.4rem" }}>{method.icon}</span>
        </div>
        <div className="compost-card-title">
          <h3>{method.name}</h3>
          <p>{method.subtitle}</p>
        </div>
        <button className={`compost-expand-btn${expanded ? " rotated" : ""}`}>
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>

      <div className="compost-card-badges">
        <span className="compost-badge" style={{ background: "#f1f3ea", color: "#4f6b3c" }}>
          <i className="fas fa-clock" style={{ marginRight: "0.3rem", fontSize: "0.65rem" }}></i>{method.time}
        </span>
        <span className="compost-badge" style={{ background: "#fce4ec", color: method.difficultyColor }}>
          <i className="fas fa-signal" style={{ marginRight: "0.3rem", fontSize: "0.65rem" }}></i>{method.difficulty}
        </span>
        <span className="compost-badge" style={{ background: "#e3f2fd", color: "#0277bd" }}>
          <i className="fas fa-home" style={{ marginRight: "0.3rem", fontSize: "0.65rem" }}></i>{method.space}
        </span>
        {method.badges.map((b, i) => (
          <span key={i} className="compost-badge" style={{ background: b.bg, color: b.color }}>{b.label}</span>
        ))}
      </div>

      {expanded && (
        <div className="compost-card-body">
          <h4>🟢 Green Materials (Nitrogen-rich)</h4>
          <div className="compost-materials-list">
            {method.greenMaterials.map((m, i) => (
              <span key={i} className="material-chip green">{m}</span>
            ))}
          </div>
          <h4>🟤 Brown Materials (Carbon-rich)</h4>
          <div className="compost-materials-list">
            {method.brownMaterials.map((m, i) => (
              <span key={i} className="material-chip brown">{m}</span>
            ))}
          </div>
          <h4>📋 Step-by-Step Process</h4>
          <ol className="compost-step-list">
            {method.steps.map((step, i) => (
              <li key={i}>
                <span className="step-num">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="compost-tip-box">
            <i className="fas fa-lightbulb"></i>
            <span><strong>Pro Tip:</strong> {method.tip}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompostMethodCard;
