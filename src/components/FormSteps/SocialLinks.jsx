function SocialLinks({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      social: { ...formData.social, [e.target.name]: e.target.value }
    });
  };

  return (
    <div>
      <h2>Social Links</h2>
      <p style={{ color: "#666" }}>Add your contact and social links</p>

      <div style={{ marginBottom: "15px" }}>
        <label>GitHub URL</label><br />
        <input
          name="github"
          value={formData.social.github}
          onChange={handleChange}
          placeholder="https://github.com/yourusername"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>LinkedIn URL</label><br />
        <input
          name="linkedin"
          value={formData.social.linkedin}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/yourusername"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Email Address</label><br />
        <input
          name="email"
          value={formData.social.email}
          onChange={handleChange}
          placeholder="you@email.com"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>
    </div>
  );
}

export default SocialLinks;