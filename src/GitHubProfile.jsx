import { useState } from "react";

const skills = {
  Frontend: ["Angular 2–19+", "React JS", "NgRx", "Redux", "RxJS", "TypeScript", "Micro Frontends", "Ionic", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "RESTful APIs", "Microservices", "JWT Auth", "Redis"],
  Database: ["MongoDB", "Mongoose ODM"],
  "Cloud & DevOps": ["AWS EC2", "Auto-Scaling", "S3", "CI/CD", "Git", "GitHub", "Docker"],
  Testing: ["Jasmine", "Karma", "Jest", "SonarQube", "Black Duck", "Postman"],
};

const repos = [
  {
    name: "verso-mfe-angular",
    desc: "Angular v19 Micro Frontend (Module Federation) for Mercedes-Benz global vehicle ordering platform",
    lang: "TypeScript",
    langColor: "#3178c6",
    stars: 148,
    forks: 34,
    tags: ["Angular", "NgRx", "Micro Frontend"],
  },
  {
    name: "ngrx-state-patterns",
    desc: "Advanced NgRx state management patterns — effects, selectors, entity adapters, and router integration",
    lang: "TypeScript",
    langColor: "#3178c6",
    stars: 93,
    forks: 21,
    tags: ["NgRx", "RxJS", "Angular"],
  },
  {
    name: "mern-hr-portal",
    desc: "Full-stack MERN HR recruitment portal supporting 500+ concurrent users with Jest-tested REST APIs",
    lang: "JavaScript",
    langColor: "#f1e05a",
    stars: 76,
    forks: 18,
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "mean-health-platform",
    desc: "MEAN Stack health monitoring app for 100k+ users — Ionic mobile + AWS EC2 microservices with 99.9% uptime",
    lang: "TypeScript",
    langColor: "#3178c6",
    stars: 112,
    forks: 29,
    tags: ["Angular", "Ionic", "AWS"],
  },
  {
    name: "node-microservices-kit",
    desc: "Opinionated Node.js + Express microservices starter with JWT auth, Redis caching, and Docker support",
    lang: "JavaScript",
    langColor: "#f1e05a",
    stars: 64,
    forks: 15,
    tags: ["Node.js", "Express", "Docker"],
  },
  {
    name: "claude-ai-integrations",
    desc: "AI-powered features using Anthropic Claude API — chatbots, document analysis, and intelligent form assistants",
    lang: "TypeScript",
    langColor: "#3178c6",
    stars: 57,
    forks: 11,
    tags: ["Claude AI", "TypeScript", "LLM"],
  },
];

const experience = [
  {
    role: "Senior Full Stack Developer",
    company: "Infosys Ltd",
    period: "Oct 2022 – Present",
    project: "VERSO – Mercedes-Benz Global Vehicle Ordering",
    highlights: [
      "Led Angular v19 Micro Frontend (Module Federation) — reduced release cycles by 30%",
      "Designed NgRx state patterns, cut state-related bugs by 40%",
      "Node.js/Express RESTful APIs for high-throughput global order processing",
      "Zero critical CVEs via SonarQube + Black Duck scanning",
    ],
    color: "#238636",
  },
  {
    role: "Full Stack Developer",
    company: "Innominds Software",
    period: "May 2021 – Sept 2022",
    project: "MySpaceNX – HR Recruitment & Employee Portal",
    highlights: [
      "Built responsive React app with REST integration for 500+ concurrent HR users",
      "85%+ unit test coverage, reducing post-release defects by 25%",
      "Led sprint planning, backlog grooming, and Scrum ceremonies",
    ],
    color: "#1f6feb",
  },
  {
    role: "Full Stack Developer",
    company: "Dhanush Infotech",
    period: "Sept 2018 – May 2021",
    project: "Rakthadaan Bharathi & RBSK – Health Platforms",
    highlights: [
      "MEAN Stack for web + Ionic mobile — 100,000+ registered users",
      "AWS EC2 microservices with auto-scaling, 99.9% uptime",
      "Reusable Angular component libraries with Reactive Forms",
    ],
    color: "#8957e5",
  },
];

const contributions = Array.from({ length: 52 * 7 }, (_, i) => {
  const r = Math.random();
  if (r < 0.3) return 0;
  if (r < 0.55) return 1;
  if (r < 0.75) return 2;
  if (r < 0.9) return 3;
  return 4;
});

const contribColors = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

function ContributionGraph() {
  const weeks = [];
  for (let w = 0; w < 52; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const level = contributions[w * 7 + d];
      days.push(
        <rect
          key={d}
          width={10}
          height={10}
          rx={2}
          x={0}
          y={d * 12}
          fill={contribColors[level]}
          style={{ cursor: "pointer" }}
        />
      );
    }
    weeks.push(
      <g key={w} transform={`translate(${w * 12}, 0)`}>
        {days}
      </g>
    );
  }
  return (
    <svg viewBox={`0 0 ${52 * 12} ${7 * 12}`} style={{ width: "100%", height: "auto" }}>
      {weeks}
    </svg>
  );
}

const tagColors = {
  Angular: { bg: "#dd0031", text: "#fff" },
  TypeScript: { bg: "#3178c6", text: "#fff" },
  "React": { bg: "#61dafb", text: "#0a1628" },
  "Node.js": { bg: "#339933", text: "#fff" },
  NgRx: { bg: "#ba2bd2", text: "#fff" },
  Redux: { bg: "#764abc", text: "#fff" },
  RxJS: { bg: "#b7178c", text: "#fff" },
  MongoDB: { bg: "#47a248", text: "#fff" },
  AWS: { bg: "#ff9900", text: "#0a1628" },
  Docker: { bg: "#2496ed", text: "#fff" },
  Ionic: { bg: "#3880ff", text: "#fff" },
  "Micro Frontend": { bg: "#1a365d", text: "#90cdf4" },
  "Claude AI": { bg: "#cc785c", text: "#fff" },
  Express: { bg: "#888", text: "#fff" },
  LLM: { bg: "#5a4fcf", text: "#fff" },
  Redis: { bg: "#dc382d", text: "#fff" },
  default: { bg: "#21262d", text: "#c9d1d9" },
};

function Tag({ label }) {
  const c = tagColors[label] || tagColors.default;
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        fontSize: 11,
        fontWeight: 500,
        padding: "2px 8px",
        borderRadius: 20,
        display: "inline-block",
      }}
    >
      {label}
    </span>
  );
}

export default function GitHubProfile() {
  const [activeTab, setActiveTab] = useState("experience");
  const [activeSkillTab, setActiveSkillTab] = useState("Frontend");
  // const tabs = ["overview", "repositories", "experience", "skills"];

  const tabs = ["experience", "skills"];

  return (
    <div
      style={{
        background: "#0d1117",
        color: "#c9d1d9",
        minHeight: "100vh",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSize: 14,
        lineHeight: 1.5,
      }}
    >
      {/* Top nav bar */}
      <div
        style={{
          background: "#161b22",
          borderBottom: "1px solid #30363d",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <svg height={32} viewBox="0 0 16 16" fill="#c9d1d9">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
        <span style={{ color: "#58a6ff", fontWeight: 600, fontSize: 15 }}>Ram Venkatesh</span>
        <span style={{ color: "#8b949e", fontSize: 13 }}>/ profile</span>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
          {/* Sidebar */}
          <div style={{ width: 260, flexShrink: 0 }}>
            {/* Avatar */}
            <div
              style={{
                width: 256,
                height: 256,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #238636 0%, #1f6feb 50%, #8957e5 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 80,
                fontWeight: 700,
                color: "#fff",
                border: "4px solid #30363d",
                marginBottom: 16,
                letterSpacing: -2,
              }}
            >
              RV
            </div>

            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#e6edf3" }}>Ram Venkatesh</div>
              <div style={{ fontSize: 16, color: "#8b949e", marginBottom: 8 }}>iamramvenkatesh</div>
            </div>

            <p style={{ fontSize: 13, color: "#c9d1d9", marginBottom: 16, lineHeight: 1.6 }}>
              Senior Full Stack Developer with 7.7+ years in MEAN/MERN. Micro Frontend architect, AI integrator.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "#8b949e", fontSize: 13 }}>
              <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C5.24 0 3 2.24 3 5c0 3.75 5 11 5 11s5-7.25 5-11C13 2.24 10.76 0 8 0zm0 7.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
              Hyderabad, Telangana, India
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "#8b949e", fontSize: 13 }}>
              <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor">
                <path d="M0 8a8 8 0 1116 0A8 8 0 010 8zm8-7a7 7 0 100 14A7 7 0 008 1zM6.5 7.25a.75.75 0 000 1.5h1a.25.25 0 01.25.25v.5a.75.75 0 001.5 0v-.5A1.75 1.75 0 007.5 7.25h-1z" />
              </svg>
              <a href="https://linkedin.com/in/iamramvenkatesh" style={{ color: "#58a6ff", textDecoration: "none" }}>
                linkedin.com/in/iamramvenkatesh
              </a>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "#8b949e", fontSize: 13 }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <a href="mailto:iamramvenkatesh@gmail.com" style={{ color: "#58a6ff", textDecoration: "none" }}>
                iamramvenkatesh@gmail.com
              </a>
            </div>

            <div style={{ borderTop: "1px solid #30363d", paddingTop: 16, marginTop: 16 }}>
              <div style={{ fontWeight: 600, color: "#e6edf3", marginBottom: 8, fontSize: 13 }}>Achievements</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[
                  { icon: "🏆", label: "7.7+ Years" },
                  { icon: "☁️", label: "AWS Certified" },
                  { icon: "🤖", label: "GitHub Copilot" },
                  { icon: "📦", label: "Micro Frontend" },
                  { icon: "🛡️", label: "Zero CVEs" },
                  { icon: "📈", label: "100K+ Users" },
                ].map((a) => (
                  <div
                    key={a.label}
                    style={{
                      background: "#161b22",
                      border: "1px solid #30363d",
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 12,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <span>{a.icon}</span>
                    <span style={{ color: "#e6edf3" }}>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid #30363d", paddingTop: 16, marginTop: 16 }}>
              <div style={{ fontWeight: 600, color: "#e6edf3", marginBottom: 8, fontSize: 13 }}>Certifications</div>
              {[
                { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: 2026 },
                { name: "GitHub Copilot", issuer: "Microsoft", year: 2026 },
              ].map((c) => (
                <div
                  key={c.name}
                  style={{
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 6,
                    padding: "8px 12px",
                    marginBottom: 8,
                  }}
                >
                  <div style={{ fontSize: 12, color: "#e6edf3", fontWeight: 500 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: "#8b949e" }}>
                    {c.issuer} · {c.year}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
                marginBottom: 20,
              }}
            >
              {[
                { label: "Repositories", value: "24" },
                { label: "Stars", value: "550" },
                { label: "Commits (2026)", value: "1.2K" },
                { label: "PRs Merged", value: "340" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 8,
                    padding: "12px 16px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 700, color: "#e6edf3" }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "#8b949e" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: "1px solid #30363d", marginBottom: 20, display: "flex", gap: 0 }}>
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: "none",
                    border: "none",
                    color: activeTab === tab ? "#e6edf3" : "#8b949e",
                    fontSize: 14,
                    fontWeight: activeTab === tab ? 600 : 400,
                    padding: "8px 16px",
                    cursor: "pointer",
                    borderBottom: activeTab === tab ? "2px solid #f78166" : "2px solid transparent",
                    textTransform: "capitalize",
                    transition: "color 0.15s",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Overview tab */}
            {activeTab === "overview" && (
              <div>
                {/* Contribution graph */}
                <div
                  style={{
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 8,
                    padding: "16px 20px",
                    marginBottom: 20,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e6edf3", marginBottom: 12 }}>
                    1,287 contributions in the last year
                  </div>
                  <ContributionGraph />
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8, justifyContent: "flex-end" }}>
                    <span style={{ fontSize: 11, color: "#8b949e" }}>Less</span>
                    {contribColors.map((c, i) => (
                      <div key={i} style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
                    ))}
                    <span style={{ fontSize: 11, color: "#8b949e" }}>More</span>
                  </div>
                </div>

                {/* Pinned repos */}
                <div style={{ fontSize: 14, fontWeight: 600, color: "#e6edf3", marginBottom: 12 }}>
                  📌 Pinned repositories
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: 12,
                  }}
                >
                  {repos.slice(0, 4).map((repo) => (
                    <div
                      key={repo.name}
                      style={{
                        background: "#161b22",
                        border: "1px solid #30363d",
                        borderRadius: 8,
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        transition: "border-color 0.2s",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#58a6ff")}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#30363d")}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <svg width={14} height={14} viewBox="0 0 16 16" fill="#8b949e">
                          <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
                        </svg>
                        <span style={{ color: "#58a6ff", fontWeight: 600, fontSize: 14 }}>{repo.name}</span>
                        <span
                          style={{
                            fontSize: 11,
                            border: "1px solid #30363d",
                            borderRadius: 20,
                            padding: "1px 7px",
                            color: "#8b949e",
                          }}
                        >
                          Public
                        </span>
                      </div>
                      <p style={{ fontSize: 12, color: "#8b949e", margin: 0, lineHeight: 1.5 }}>{repo.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {repo.tags.map((t) => (
                          <Tag key={t} label={t} />
                        ))}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: "auto", paddingTop: 4 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <div
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: "50%",
                              background: repo.langColor,
                            }}
                          />
                          <span style={{ fontSize: 12, color: "#8b949e" }}>{repo.lang}</span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#8b949e" }}>
                          ⭐ {repo.stars}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#8b949e" }}>
                          🍴 {repo.forks}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Repositories tab */}
            {false && activeTab === "repositories" && (
              <div>
                <div style={{ marginBottom: 16, color: "#8b949e", fontSize: 13 }}>
                  {repos.length} public repositories
                </div>
                {repos.map((repo) => (
                  <div
                    key={repo.name}
                    style={{
                      borderBottom: "1px solid #30363d",
                      padding: "20px 0",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <a style={{ color: "#58a6ff", fontWeight: 600, fontSize: 16, textDecoration: "none", cursor: "pointer" }}>
                        {repo.name}
                      </a>
                      <span
                        style={{
                          fontSize: 11,
                          border: "1px solid #30363d",
                          borderRadius: 20,
                          padding: "1px 7px",
                          color: "#8b949e",
                        }}
                      >
                        Public
                      </span>
                    </div>
                    <p style={{ color: "#8b949e", fontSize: 13, margin: "0 0 10px" }}>{repo.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                      {repo.tags.map((t) => (
                        <Tag key={t} label={t} />
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: repo.langColor }} />
                        <span style={{ fontSize: 12, color: "#8b949e" }}>{repo.lang}</span>
                      </span>
                      <span style={{ fontSize: 12, color: "#8b949e" }}>⭐ {repo.stars}</span>
                      <span style={{ fontSize: 12, color: "#8b949e" }}>🍴 {repo.forks}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Experience tab */}
            {activeTab === "experience" && (
              <div>
                <div style={{ position: "relative", paddingLeft: 24 }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 7,
                      top: 0,
                      bottom: 0,
                      width: 2,
                      background: "#30363d",
                    }}
                  />
                  {experience.map((exp, i) => (
                    <div key={i} style={{ position: "relative", marginBottom: 32 }}>
                      <div
                        style={{
                          position: "absolute",
                          left: -21,
                          top: 4,
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: exp.color,
                          border: "2px solid #0d1117",
                        }}
                      />
                      <div
                        style={{
                          background: "#161b22",
                          border: "1px solid #30363d",
                          borderRadius: 8,
                          padding: 16,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                          <div>
                            <span style={{ fontSize: 16, fontWeight: 700, color: "#e6edf3" }}>{exp.role}</span>
                            <span style={{ color: "#58a6ff", marginLeft: 8, fontSize: 14 }}>@ {exp.company}</span>
                          </div>
                          <span
                            style={{
                              fontSize: 12,
                              background: "#21262d",
                              border: "1px solid #30363d",
                              borderRadius: 6,
                              padding: "2px 8px",
                              color: "#8b949e",
                            }}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            color: "#8b949e",
                            fontStyle: "italic",
                            marginBottom: 12,
                          }}
                        >
                          {exp.project}
                        </div>
                        <ul style={{ margin: 0, paddingLeft: 16 }}>
                          {exp.highlights.map((h, j) => (
                            <li key={j} style={{ color: "#c9d1d9", fontSize: 13, marginBottom: 4, lineHeight: 1.6 }}>
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div
                  style={{
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 8,
                    padding: 16,
                    marginTop: 8,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e6edf3", marginBottom: 12 }}>🎓 Education</div>
                  {[
                    { degree: "M.Tech in Computer Science", inst: "Gudlavalleru Engineering College", year: "2017", score: "CGPA: 9.1/10" },
                    { degree: "B.Tech in Computer Science", inst: "SVIET, Nandamuru", year: "2014", score: "Score: 72%" },
                  ].map((e) => (
                    <div key={e.degree} style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 500, color: "#e6edf3", fontSize: 13 }}>{e.degree}</div>
                        <div style={{ color: "#8b949e", fontSize: 12 }}>{e.inst}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#3fb950", fontSize: 12, fontWeight: 600 }}>{e.score}</div>
                        <div style={{ color: "#8b949e", fontSize: 12 }}>{e.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills tab */}
            {activeTab === "skills" && (
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                  {Object.keys(skills).map((k) => (
                    <button
                      key={k}
                      onClick={() => setActiveSkillTab(k)}
                      style={{
                        background: activeSkillTab === k ? "#238636" : "#21262d",
                        border: `1px solid ${activeSkillTab === k ? "#2ea043" : "#30363d"}`,
                        borderRadius: 6,
                        padding: "5px 12px",
                        color: activeSkillTab === k ? "#fff" : "#c9d1d9",
                        fontSize: 13,
                        cursor: "pointer",
                        fontWeight: activeSkillTab === k ? 600 : 400,
                      }}
                    >
                      {k}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  {skills[activeSkillTab].map((skill) => (
                    <div
                      key={skill}
                      style={{
                        background: "#161b22",
                        border: "1px solid #30363d",
                        borderRadius: 8,
                        padding: "10px 16px",
                        color: "#e6edf3",
                        fontSize: 14,
                        fontWeight: 500,
                        transition: "border-color 0.15s, background 0.15s",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#238636";
                        e.currentTarget.style.background = "#1c2a1c";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#30363d";
                        e.currentTarget.style.background = "#161b22";
                      }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 24,
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 8,
                    padding: 16,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e6edf3", marginBottom: 12 }}>
                    Language proficiency
                  </div>
                  {[
                    { lang: "TypeScript", pct: 45, color: "#3178c6" },
                    { lang: "JavaScript", pct: 30, color: "#f1e05a" },
                    { lang: "HTML/CSS", pct: 15, color: "#e34c26" },
                    { lang: "Shell/YAML", pct: 10, color: "#89e051" },
                  ].map((l) => (
                    <div key={l.lang} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 13, color: "#c9d1d9" }}>{l.lang}</span>
                        <span style={{ fontSize: 12, color: "#8b949e" }}>{l.pct}%</span>
                      </div>
                      <div style={{ background: "#21262d", borderRadius: 4, height: 8, overflow: "hidden" }}>
                        <div
                          style={{
                            width: `${l.pct}%`,
                            height: "100%",
                            background: l.color,
                            borderRadius: 4,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid #21262d",
          padding: "20px 24px",
          textAlign: "center",
          color: "#484f58",
          fontSize: 12,
          marginTop: 40,
        }}
      >
        © 2026 Ram Venkatesh · Senior Full Stack Developer · Hyderabad, India
      </div>
    </div>
  );
}
