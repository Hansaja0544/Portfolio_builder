export function generateHTML(data) {
  const skillTags = data.skills
    .map(s => `<span class="skill-tag">${s}</span>`)
    .join("");

  const projectCards = data.projects
    .map(p => `
      <div class="project-card">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        ${p.url ? `<a href="${p.url}" target="_blank">View Project →</a>` : ""}
      </div>
    `).join("");

  const socialLinks = `
    ${data.social.email ? `<a href="mailto:${data.social.email}">Email</a>` : ""}
    ${data.social.github ? `<a href="${data.social.github}" target="_blank">GitHub</a>` : ""}
    ${data.social.linkedin ? `<a href="${data.social.linkedin}" target="_blank">LinkedIn</a>` : ""}
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.name} — Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Segoe UI', sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      line-height: 1.6;
    }

    header {
      text-align: center;
      padding: 80px 20px 60px;
      background: linear-gradient(135deg, #1e293b, #0f172a);
      border-bottom: 1px solid #1e293b;
    }

    header h1 {
      font-size: 3rem;
      color: #f8fafc;
      margin-bottom: 10px;
    }

    header p.role {
      font-size: 1.2rem;
      color: #38bdf8;
      margin-bottom: 20px;
    }

    header p.bio {
      max-width: 600px;
      margin: 0 auto;
      color: #94a3b8;
      font-size: 1rem;
    }

    section {
      max-width: 800px;
      margin: 60px auto;
      padding: 0 20px;
    }

    section h2 {
      font-size: 1.6rem;
      color: #38bdf8;
      margin-bottom: 25px;
      padding-bottom: 10px;
      border-bottom: 1px solid #1e293b;
    }

    .skill-tag {
      display: inline-block;
      background: #1e293b;
      color: #38bdf8;
      border: 1px solid #38bdf8;
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 0.9rem;
      margin: 5px;
    }

    .project-card {
      background: #1e293b;
      border-radius: 10px;
      padding: 25px;
      margin-bottom: 20px;
      border: 1px solid #334155;
    }

    .project-card h3 {
      font-size: 1.2rem;
      color: #f8fafc;
      margin-bottom: 10px;
    }

    .project-card p {
      color: #94a3b8;
      margin-bottom: 15px;
    }

    .project-card a {
      color: #38bdf8;
      text-decoration: none;
      font-weight: 500;
    }

    .project-card a:hover { text-decoration: underline; }

    footer {
      text-align: center;
      padding: 40px 20px;
      border-top: 1px solid #1e293b;
      margin-top: 60px;
    }

    footer a {
      color: #38bdf8;
      text-decoration: none;
      margin: 0 15px;
      font-size: 1rem;
    }

    footer a:hover { text-decoration: underline; }
  </style>
</head>
<body>

  <header>
    <h1>${data.name || "Your Name"}</h1>
    <p class="role">${data.role || "Your Role"}</p>
    <p class="bio">${data.bio || ""}</p>
  </header>

  ${data.skills.length > 0 ? `
  <section>
    <h2>Skills</h2>
    <div>${skillTags}</div>
  </section>` : ""}

  ${data.projects.length > 0 ? `
  <section>
    <h2>Projects</h2>
    ${projectCards}
  </section>` : ""}

  <footer>${socialLinks}</footer>

</body>
</html>`;
}