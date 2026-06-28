function Projects({ formData, setFormData }) {
  const addProject = () => {
    setFormData({
      ...formData,
      projects: [...formData.projects, { title: "", desc: "", url: "" }]
    });
  };

  const updateProject = (index, field, value) => {
    const updated = formData.projects.map((p, i) =>
      i === index ? { ...p, [field]: value } : p
    );
    setFormData({ ...formData, projects: updated });
  };

  const removeProject = (index) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index)
    });
  };

  return (
    <div>
      <h2>Projects</h2>
      <p style={{ color: "#666" }}>Add your best projects</p>

      {formData.projects.map((project, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <strong>Project {index + 1}</strong>
            <span
              onClick={() => removeProject(index)}
              style={{ cursor: "pointer", color: "red" }}
            >
              Remove
            </span>
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Title</label><br />
            <input
              value={project.title}
              onChange={e => updateProject(index, "title", e.target.value)}
              placeholder="e.g. Portfolio Website"
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Description</label><br />
            <textarea
              value={project.desc}
              onChange={e => updateProject(index, "desc", e.target.value)}
              placeholder="What does this project do?"
              rows={3}
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Live URL</label><br />
            <input
              value={project.url}
              onChange={e => updateProject(index, "url", e.target.value)}
              placeholder="https://myproject.com"
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
          </div>
        </div>
      ))}

      <button
        onClick={addProject}
        style={{
          background: "#3b82f6",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%"
        }}
      >
        + Add Project
      </button>
    </div>
  );
}

export default Projects;