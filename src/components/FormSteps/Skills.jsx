import { useState } from "react";

function Skills({ formData, setFormData }) {
  const [input, setInput] = useState("");

  const addSkill = (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      if (!formData.skills.includes(input.trim())) {
        setFormData({ ...formData, skills: [...formData.skills, input.trim()] });
      }
      setInput("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skillToRemove)
    });
  };

  return (
    <div>
      <h2>Skills</h2>
      <p style={{ color: "#666" }}>Type a skill and press Enter to add it</p>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={addSkill}
        placeholder="e.g. React, Python, Figma..."
        style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {formData.skills.map(skill => (
          <span
            key={skill}
            style={{
              background: "#3b82f6",
              color: "white",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            {skill}
            <span
              onClick={() => removeSkill(skill)}
              style={{ cursor: "pointer", fontWeight: "bold" }}
            >
              ×
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;