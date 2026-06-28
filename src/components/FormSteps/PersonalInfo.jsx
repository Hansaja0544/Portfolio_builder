function PersonalInfo({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2>Personal Info</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Full Name</label><br />
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. John Doe"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Job Title / Role</label><br />
        <input
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="e.g. Frontend Developer"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Short Bio</label><br />
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Write 2-3 sentences about yourself..."
          rows={4}
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>
    </div>
  );
}

export default PersonalInfo;