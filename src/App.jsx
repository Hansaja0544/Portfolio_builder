import { useState } from "react";
import PersonalInfo from "./components/FormSteps/PersonalInfo";
import Skills from "./components/FormSteps/Skills";
import Projects from "./components/FormSteps/Projects";
import SocialLinks from "./components/FormSteps/SocialLinks";
import { generateHTML } from "./templates/generateHTML";

const STEP_LABELS = ["Personal Info", "Skills", "Projects", "Social Links"];

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "", role: "", bio: "",
    skills: [],
    projects: [],
    social: { github: "", linkedin: "", email: "" }
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  const html = generateHTML(formData);

  const handleDownload = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formData.name || "portfolio"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT PANEL */}
      <div style={{
        width: "420px", minWidth: "420px",
        background: "#0f172a",
        borderRight: "1px solid #1e293b",
        display: "flex", flexDirection: "column",
        overflowY: "auto"
      }}>
        {/* Header */}
        <div style={{
          padding: "28px 30px 20px",
          borderBottom: "1px solid #1e293b"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "16px"
            }}>✦</div>
            <span style={{ fontWeight: "700", fontSize: "1rem", color: "#f8fafc" }}>
              Portfolio Builder
            </span>
          </div>

          {/* Step indicators */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {STEP_LABELS.map((label, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "24px", height: "24px", borderRadius: "50%",
                  background: i + 1 < step ? "#3b82f6" : i + 1 === step ? "#3b82f6" : "#1e293b",
                  border: i + 1 === step ? "2px solid #60a5fa" : "2px solid #334155",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "11px", fontWeight: "700", color: "white", flexShrink: 0
                }}>
                  {i + 1 < step ? "✓" : i + 1}
                </div>
                <span style={{
                  fontSize: "0.85rem",
                  color: i + 1 === step ? "#f8fafc" : i + 1 < step ? "#3b82f6" : "#475569",
                  fontWeight: i + 1 === step ? "600" : "400"
                }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form content */}
        <div style={{ padding: "28px 30px", flex: 1 }}>
          {step === 1 && <PersonalInfo formData={formData} setFormData={setFormData} />}
          {step === 2 && <Skills formData={formData} setFormData={setFormData} />}
          {step === 3 && <Projects formData={formData} setFormData={setFormData} />}
          {step === 4 && <SocialLinks formData={formData} setFormData={setFormData} />}
        </div>

        {/* Bottom buttons */}
        <div style={{
          padding: "20px 30px",
          borderTop: "1px solid #1e293b",
          display: "flex", flexDirection: "column", gap: "10px"
        }}>
          <div style={{ display: "flex", gap: "10px" }}>
            {step > 1 && (
              <button onClick={prevStep} style={{
                flex: 1, padding: "11px",
                background: "transparent",
                border: "1px solid #334155",
                borderRadius: "8px", color: "#94a3b8",
                fontSize: "0.9rem"
              }}>
                ← Back
              </button>
            )}
            {step < 4 && (
              <button onClick={nextStep} style={{
                flex: 1, padding: "11px",
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                border: "none", borderRadius: "8px",
                color: "white", fontWeight: "600", fontSize: "0.9rem"
              }}>
                Next →
              </button>
            )}
          </div>

          {step === 4 && (
            <button onClick={handleDownload} style={{
              width: "100%", padding: "13px",
              background: "linear-gradient(135deg, #22c55e, #16a34a)",
              border: "none", borderRadius: "8px",
              color: "white", fontWeight: "700", fontSize: "1rem",
              letterSpacing: "0.02em"
            }}>
              ⬇ Download Portfolio
            </button>
          )}
        </div>
      </div>

      {/* RIGHT PANEL — Preview */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#020617" }}>
        <div style={{
          padding: "10px 20px",
          background: "#0f172a",
          borderBottom: "1px solid #1e293b",
          display: "flex", alignItems: "center", gap: "8px"
        }}>
          <div style={{ display: "flex", gap: "6px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ef4444" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f59e0b" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#22c55e" }} />
          </div>
          <span style={{ color: "#475569", fontSize: "0.8rem", marginLeft: "8px" }}>
            Live Preview — updates as you type
          </span>
        </div>
        <iframe
          srcDoc={html}
          title="Portfolio Preview"
          style={{ flex: 1, border: "none", width: "100%" }}
        />
      </div>

    </div>
  );
}

export default App;