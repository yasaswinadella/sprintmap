import { useState, useEffect } from "react";

// ─── THEME COLORS ───────────────────────────────────────────────────────────
const C = {
  yellow: "#FFC107",
  yellowDark: "#FFB300",
  white: "#FFFFFF",
  cream: "#FFFDF5",
  dark: "#1F2937",
  gray: "#6B7280",
  light: "#F3F4F6",
  border: "#E5E7EB",
  success: "#22C55E",
  danger: "#EF4444",
  info: "#3B82F6",
};

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function Btn({ children, onClick, variant = "primary", style = {}, disabled }) {
  const base = {
    padding: "10px 22px",
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 15,
    cursor: disabled ? "not-allowed" : "pointer",
    border: "none",
    transition: "all 0.18s",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    opacity: disabled ? 0.55 : 1,
  };
  const variants = {
    primary: { background: C.yellow, color: C.dark },
    outline: { background: "transparent", color: C.dark, border: `1.5px solid ${C.border}` },
    ghost: { background: "transparent", color: C.gray, border: "none" },
    danger: { background: C.danger, color: "#fff" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.white,
      borderRadius: 16,
      border: `1px solid ${C.border}`,
      padding: "20px 24px",
      ...style,
    }}>
      {children}
    </div>
  );
}

function Badge({ children, color = C.yellow }) {
  return (
    <span style={{
      background: color + "22",
      color: color === C.yellow ? "#92620A" : color,
      borderRadius: 20,
      padding: "2px 10px",
      fontSize: 12,
      fontWeight: 600,
    }}>
      {children}
    </span>
  );
}

function ProgressRing({ pct = 0, size = 80, stroke = 8, color = C.yellow }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.light} strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dy="0.35em" fontSize={size / 5} fontWeight={700} fill={C.dark}>
        {pct}%
      </text>
    </svg>
  );
}

function Input({ label, type = "text", value, onChange, placeholder, style = {} }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.dark, marginBottom: 6 }}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "10px 14px",
          borderRadius: 10,
          border: `1.5px solid ${C.border}`,
          fontSize: 15,
          outline: "none",
          background: C.white,
          color: C.dark,
          boxSizing: "border-box",
          ...style,
        }}
      />
    </div>
  );
}

function TopNav({ page, setPage, user }) {
  return (
    <nav style={{
      background: C.white,
      borderBottom: `1px solid ${C.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 32px",
      height: 60,
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage(user ? "dashboard" : "landing")}>
        <span style={{ fontSize: 22, fontWeight: 800, color: C.dark }}>Sprint</span>
        <span style={{ fontSize: 22, fontWeight: 800, color: C.yellow }}>Map</span>
      </div>
      {user ? (
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["dashboard", "roadmap", "tasks", "tests", "profile"].map(p => (
            <button key={p} onClick={() => setPage(p)} style={{
              background: page === p ? C.yellow + "22" : "transparent",
              border: "none",
              borderRadius: 8,
              padding: "6px 14px",
              color: page === p ? "#92620A" : C.gray,
              fontWeight: page === p ? 600 : 400,
              cursor: "pointer",
              fontSize: 14,
              textTransform: "capitalize",
            }}>{p}</button>
          ))}
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: C.yellow,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: 13, color: C.dark, cursor: "pointer"
          }}>{user.name?.slice(0, 2).toUpperCase()}</div>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={() => setPage("login")} style={{ padding: "7px 18px" }}>Login</Btn>
          <Btn onClick={() => setPage("signup")} style={{ padding: "7px 18px" }}>Sign Up</Btn>
        </div>
      )}
    </nav>
  );
}

// ─── PAGE 1: LANDING ─────────────────────────────────────────────────────────
function Landing({ setPage }) {
  const stats = [{ v: "10,000+", l: "Students" }, { v: "50,000+", l: "Tasks Completed" }, { v: "1,000+", l: "Projects Built" }];
  const features = [
    { icon: "🗺️", title: "Personalized Roadmaps", desc: "AI builds your exact learning path based on your goals and current skills." },
    { icon: "✅", title: "Daily Tasks", desc: "Bite-sized tasks every day — read, watch, practice, quiz." },
    { icon: "📝", title: "Weekly Tests", desc: "MCQs, coding challenges, and mini-projects every Sunday." },
    { icon: "🤖", title: "AI Mentor", desc: "Ask questions, debug code, and get concept explanations anytime." },
    { icon: "📊", title: "Analytics", desc: "Track study hours, scores, and learning velocity over time." },
    { icon: "🏆", title: "Certificates", desc: "Earn certificates for completing roadmaps and projects." },
  ];
  return (
    <div style={{ background: C.cream, minHeight: "100vh" }}>
      <div style={{ textAlign: "center", padding: "80px 32px 60px", maxWidth: 700, margin: "0 auto" }}>
        <Badge color={C.yellow}>🚀 AI-Powered Learning</Badge>
        <h1 style={{ fontSize: 52, fontWeight: 800, color: C.dark, margin: "20px 0 18px", lineHeight: 1.1 }}>
          Master Any Skill With<br />
          <span style={{ color: C.yellow }}>AI-Powered Roadmaps</span>
        </h1>
        <p style={{ fontSize: 18, color: C.gray, marginBottom: 36, lineHeight: 1.7 }}>
          Daily tasks, weekly tests, project tracking, and AI mentoring —<br />all in one place.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
          <Btn onClick={() => setPage("signup")} style={{ fontSize: 17, padding: "13px 30px" }}>Get Started Free →</Btn>
          <Btn variant="outline" onClick={() => setPage("login")} style={{ fontSize: 17, padding: "13px 30px" }}>View Demo</Btn>
        </div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56 }}>
          {stats.map(s => (
            <div key={s.l}>
              <div style={{ fontSize: 28, fontWeight: 800, color: C.dark }}>{s.v}</div>
              <div style={{ fontSize: 13, color: C.gray }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 80px" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 700, color: C.dark, marginBottom: 40 }}>Everything you need to succeed</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {features.map(f => (
            <Card key={f.title}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: C.gray, lineHeight: 1.6 }}>{f.desc}</div>
            </Card>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <Btn onClick={() => setPage("signup")} style={{ fontSize: 17, padding: "14px 36px" }}>Start Your Journey Free →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 2: SIGNUP ───────────────────────────────────────────────────────────
function Signup({ setPage, setUser }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = () => {
    if (!form.name || !form.email || !form.password) return alert("Fill all fields");
    if (form.password !== form.confirm) return alert("Passwords don't match");
    setUser({ name: form.name, email: form.email });
    setPage("goal");
  };
  return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.dark }}>Create your account</div>
          <div style={{ fontSize: 14, color: C.gray, marginTop: 6 }}>Start your learning journey today</div>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <Btn variant="outline" style={{ flex: 1, justifyContent: "center" }}>🔍 Google</Btn>
          <Btn variant="outline" style={{ flex: 1, justifyContent: "center" }}>🐙 GitHub</Btn>
        </div>
        <div style={{ textAlign: "center", color: C.gray, fontSize: 13, marginBottom: 20 }}>or sign up with email</div>
        <Input label="Full Name" value={form.name} onChange={handle("name")} placeholder="John Doe" />
        <Input label="Email" type="email" value={form.email} onChange={handle("email")} placeholder="you@email.com" />
        <Input label="Password" type="password" value={form.password} onChange={handle("password")} placeholder="Min 8 characters" />
        <Input label="Confirm Password" type="password" value={form.confirm} onChange={handle("confirm")} placeholder="Repeat password" />
        <Btn onClick={submit} style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>Create Account</Btn>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: C.gray }}>
          Already have an account?{" "}
          <span style={{ color: C.dark, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("login")}>Log in</span>
        </div>
      </Card>
    </div>
  );
}

// ─── PAGE 3: LOGIN ────────────────────────────────────────────────────────────
function Login({ setPage, setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = () => {
    if (!form.email || !form.password) return alert("Fill all fields");
    setUser({ name: "Demo User", email: form.email });
    setPage("dashboard");
  };
  return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.dark }}>Welcome back</div>
          <div style={{ fontSize: 14, color: C.gray, marginTop: 6 }}>Log in to continue learning</div>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <Btn variant="outline" style={{ flex: 1, justifyContent: "center" }}>🔍 Google</Btn>
          <Btn variant="outline" style={{ flex: 1, justifyContent: "center" }}>🐙 GitHub</Btn>
        </div>
        <div style={{ textAlign: "center", color: C.gray, fontSize: 13, marginBottom: 20 }}>or log in with email</div>
        <Input label="Email" type="email" value={form.email} onChange={handle("email")} placeholder="you@email.com" />
        <Input label="Password" type="password" value={form.password} onChange={handle("password")} placeholder="Your password" />
        <div style={{ textAlign: "right", marginBottom: 18 }}>
          <span style={{ fontSize: 13, color: C.info, cursor: "pointer", fontWeight: 500 }}>Forgot password?</span>
        </div>
        <Btn onClick={submit} style={{ width: "100%", justifyContent: "center" }}>Log In</Btn>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: C.gray }}>
          Don't have an account?{" "}
          <span style={{ color: C.dark, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("signup")}>Sign up free</span>
        </div>
      </Card>
    </div>
  );
}

// ─── PAGE 4: GOAL SELECTION ───────────────────────────────────────────────────
function GoalSelection({ setPage, setGoal }) {
  const [selected, setSelected] = useState(null);
  const paths = [
    { id: "frontend", title: "Frontend Developer", icon: "🎨", demand: "Very High", salary: "$85k–$130k", diff: "Medium", dur: "4–6 mo" },
    { id: "backend", title: "Backend Developer", icon: "⚙️", demand: "High", salary: "$90k–$140k", diff: "Medium", dur: "5–7 mo" },
    { id: "fullstack", title: "Full Stack", icon: "🌐", demand: "Very High", salary: "$95k–$150k", diff: "Hard", dur: "8–12 mo" },
    { id: "ai", title: "AI Engineer", icon: "🤖", demand: "Extremely High", salary: "$120k–$180k", diff: "Hard", dur: "10–14 mo" },
    { id: "ml", title: "Machine Learning", icon: "🧠", demand: "Very High", salary: "$110k–$170k", diff: "Hard", dur: "10–14 mo" },
    { id: "data", title: "Data Science", icon: "📊", demand: "High", salary: "$95k–$145k", diff: "Medium", dur: "6–9 mo" },
    { id: "security", title: "Cybersecurity", icon: "🔒", demand: "Very High", salary: "$100k–$160k", diff: "Hard", dur: "8–12 mo" },
    { id: "devops", title: "DevOps Engineer", icon: "🚀", demand: "High", salary: "$100k–$155k", diff: "Hard", dur: "8–12 mo" },
    { id: "mobile", title: "Mobile Developer", icon: "📱", demand: "High", salary: "$90k–$140k", diff: "Medium", dur: "6–9 mo" },
  ];
  return (
    <div style={{ background: C.cream, minHeight: "100vh", padding: "40px 32px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ marginBottom: 8, color: C.gray, fontSize: 13 }}>Step 1 of 5</div>
        <div style={{ height: 4, background: C.light, borderRadius: 4, marginBottom: 32 }}>
          <div style={{ height: 4, width: "20%", background: C.yellow, borderRadius: 4 }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: C.dark, marginBottom: 8 }}>What's your career goal?</h2>
        <p style={{ color: C.gray, marginBottom: 32 }}>We'll build a personalized roadmap just for you.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16, marginBottom: 32 }}>
          {paths.map(p => (
            <div key={p.id} onClick={() => setSelected(p.id)} style={{
              background: C.white,
              borderRadius: 16,
              border: `2px solid ${selected === p.id ? C.yellow : C.border}`,
              padding: "18px 20px",
              cursor: "pointer",
              transition: "all 0.15s",
              boxShadow: selected === p.id ? `0 0 0 3px ${C.yellow}33` : "none",
            }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{p.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 10 }}>{p.title}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {[["💼 Demand", p.demand], ["💰 Salary", p.salary], ["📈 Difficulty", p.diff], ["⏱ Duration", p.dur]].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 10, color: C.gray }}>{k}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.dark }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Btn disabled={!selected} onClick={() => { setGoal(selected); setPage("language"); }} style={{ padding: "12px 32px" }}>
          Continue →
        </Btn>
      </div>
    </div>
  );
}

// ─── PAGE 5: LANGUAGE SELECTION ───────────────────────────────────────────────
function LanguageSelection({ setPage }) {
  const [sel, setSel] = useState([]);
  const langs = ["Python", "JavaScript", "TypeScript", "Java", "C++", "C", "Go", "Rust", "Swift", "Kotlin", "C#", "PHP", "SQL"];
  const toggle = (l) => setSel(s => s.includes(l) ? s.filter(x => x !== l) : [...s, l]);
  const icons = { Python: "🐍", JavaScript: "🟡", TypeScript: "🔷", Java: "☕", "C++": "⚡", C: "🔵", Go: "🐹", Rust: "🦀", Swift: "🦅", Kotlin: "🟣", "C#": "💜", PHP: "🐘", SQL: "🗃️" };
  return (
    <div style={{ background: C.cream, minHeight: "100vh", padding: "40px 32px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ marginBottom: 8, color: C.gray, fontSize: 13 }}>Step 2 of 5</div>
        <div style={{ height: 4, background: C.light, borderRadius: 4, marginBottom: 32 }}>
          <div style={{ height: 4, width: "40%", background: C.yellow, borderRadius: 4 }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: C.dark, marginBottom: 8 }}>Pick your languages</h2>
        <p style={{ color: C.gray, marginBottom: 32 }}>Choose all languages you want to learn or already know.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
          {langs.map(l => (
            <div key={l} onClick={() => toggle(l)} style={{
              padding: "10px 20px",
              borderRadius: 30,
              border: `2px solid ${sel.includes(l) ? C.yellow : C.border}`,
              background: sel.includes(l) ? C.yellow + "22" : C.white,
              cursor: "pointer",
              fontWeight: sel.includes(l) ? 700 : 400,
              color: sel.includes(l) ? "#92620A" : C.dark,
              fontSize: 15,
              display: "flex", alignItems: "center", gap: 8,
              transition: "all 0.12s",
            }}>
              <span>{icons[l]}</span> {l}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={() => setPage("goal")}>← Back</Btn>
          <Btn disabled={sel.length === 0} onClick={() => setPage("assessment")}>Continue →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 6: SKILL ASSESSMENT ─────────────────────────────────────────────────
function SkillAssessment({ setPage }) {
  const levels = ["Never Learned", "Beginner", "Intermediate", "Advanced"];
  const skills = ["HTML", "CSS", "JavaScript", "Git", "DSA"];
  const [ratings, setRatings] = useState({});
  const allDone = skills.every(s => ratings[s] !== undefined);
  return (
    <div style={{ background: C.cream, minHeight: "100vh", padding: "40px 32px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ marginBottom: 8, color: C.gray, fontSize: 13 }}>Step 3 of 5</div>
        <div style={{ height: 4, background: C.light, borderRadius: 4, marginBottom: 32 }}>
          <div style={{ height: 4, width: "60%", background: C.yellow, borderRadius: 4 }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: C.dark, marginBottom: 8 }}>Your current skills</h2>
        <p style={{ color: C.gray, marginBottom: 32 }}>Be honest — we'll build a better plan for you.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 36 }}>
          {skills.map(skill => (
            <Card key={skill} style={{ padding: "16px 20px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.dark, marginBottom: 12 }}>{skill}</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {levels.map(l => (
                  <button key={l} onClick={() => setRatings({ ...ratings, [skill]: l })} style={{
                    padding: "7px 14px",
                    borderRadius: 8,
                    border: `1.5px solid ${ratings[skill] === l ? C.yellow : C.border}`,
                    background: ratings[skill] === l ? C.yellow : C.white,
                    color: ratings[skill] === l ? C.dark : C.gray,
                    fontWeight: ratings[skill] === l ? 700 : 400,
                    cursor: "pointer",
                    fontSize: 13,
                  }}>{l}</button>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={() => setPage("language")}>← Back</Btn>
          <Btn disabled={!allDone} onClick={() => setPage("schedule")}>Continue →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 7: STUDY SCHEDULE + DEADLINE ───────────────────────────────────────
function StudySchedule({ setPage }) {
  const [hours, setHours] = useState(null);
  const [days, setDays] = useState(null);
  const [deadline, setDeadline] = useState(null);
  const allDone = hours && days && deadline;
  return (
    <div style={{ background: C.cream, minHeight: "100vh", padding: "40px 32px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ marginBottom: 8, color: C.gray, fontSize: 13 }}>Step 4 of 5</div>
        <div style={{ height: 4, background: C.light, borderRadius: 4, marginBottom: 32 }}>
          <div style={{ height: 4, width: "80%", background: C.yellow, borderRadius: 4 }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: C.dark, marginBottom: 8 }}>Your study plan</h2>
        <p style={{ color: C.gray, marginBottom: 32 }}>Set your schedule and target deadline.</p>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 14, color: C.dark }}>⏱ Hours per day</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["1", "2", "3", "4+"].map(h => (
              <button key={h} onClick={() => setHours(h)} style={{
                flex: 1, padding: "12px 0", borderRadius: 10,
                border: `2px solid ${hours === h ? C.yellow : C.border}`,
                background: hours === h ? C.yellow : C.white,
                fontWeight: hours === h ? 700 : 400,
                color: hours === h ? C.dark : C.gray,
                cursor: "pointer", fontSize: 15,
              }}>{h}h</button>
            ))}
          </div>
        </Card>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 14, color: C.dark }}>📅 Days per week</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[3, 4, 5, 6, 7].map(d => (
              <button key={d} onClick={() => setDays(d)} style={{
                flex: 1, padding: "12px 0", borderRadius: 10,
                border: `2px solid ${days === d ? C.yellow : C.border}`,
                background: days === d ? C.yellow : C.white,
                fontWeight: days === d ? 700 : 400,
                color: days === d ? C.dark : C.gray,
                cursor: "pointer", fontSize: 15,
              }}>{d}</button>
            ))}
          </div>
        </Card>
        <Card style={{ marginBottom: 32 }}>
          <div style={{ fontWeight: 700, marginBottom: 14, color: C.dark }}>🎯 Target deadline</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["3 Months", "🏃 Fast track"], ["6 Months", "⚡ Standard"], ["12 Months", "📘 Deep dive"], ["18 Months", "🌟 Mastery"]].map(([d, sub]) => (
              <button key={d} onClick={() => setDeadline(d)} style={{
                padding: "14px 12px", borderRadius: 12, textAlign: "left",
                border: `2px solid ${deadline === d ? C.yellow : C.border}`,
                background: deadline === d ? C.yellow + "22" : C.white,
                cursor: "pointer",
              }}>
                <div style={{ fontWeight: 700, color: C.dark, fontSize: 15 }}>{d}</div>
                <div style={{ fontSize: 12, color: C.gray, marginTop: 2 }}>{sub}</div>
              </button>
            ))}
          </div>
        </Card>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={() => setPage("assessment")}>← Back</Btn>
          <Btn disabled={!allDone} onClick={() => setPage("dashboard")}>Generate My Roadmap 🚀</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 8: DASHBOARD ────────────────────────────────────────────────────────
function Dashboard({ setPage, user }) {
  const cards = [
    { title: "Overall Progress", content: <ProgressRing pct={62} size={80} /> },
    { title: "Study Streak", content: <div style={{ fontSize: 36, fontWeight: 800, color: C.dark }}>🔥 14 <span style={{ fontSize: 14, color: C.gray, fontWeight: 400 }}>days</span></div> },
    { title: "Weekly Score", content: <div style={{ fontSize: 36, fontWeight: 800, color: C.success }}>84% <span style={{ fontSize: 14, color: C.gray, fontWeight: 400 }}>avg</span></div> },
    { title: "Tasks Today", content: <div style={{ fontSize: 36, fontWeight: 800, color: C.info }}>4 <span style={{ fontSize: 14, color: C.gray, fontWeight: 400 }}>pending</span></div> },
  ];
  const modules = [
    { name: "HTML Basics", status: "completed", pct: 100 },
    { name: "CSS Fundamentals", status: "completed", pct: 100 },
    { name: "JavaScript", status: "active", pct: 62 },
    { name: "React", status: "locked", pct: 0 },
    { name: "Projects", status: "locked", pct: 0 },
  ];
  const todayTasks = [
    { icon: "📖", label: "Read", title: "JS Closures & Scope", time: "20 min" },
    { icon: "🎥", label: "Watch", title: "Async/Await Tutorial", time: "35 min" },
    { icon: "💻", label: "Practice", title: "10 Array Problems", time: "45 min" },
    { icon: "📝", label: "Quiz", title: "JS Fundamentals Quiz", time: "15 min" },
  ];
  return (
    <div style={{ background: C.light, minHeight: "100vh", padding: "32px" }}>
      <div style={{ maxWidth: 1050, margin: "0 auto" }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: C.dark, margin: 0 }}>Good morning, {user?.name?.split(" ")[0]} 👋</h1>
          <p style={{ color: C.gray, margin: "4px 0 0" }}>You're on a roll! Keep it up.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
          {cards.map(c => (
            <Card key={c.title} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 12, color: C.gray, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.title}</div>
              {c.content}
            </Card>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: C.dark }}>📚 Roadmap Progress</div>
              <span style={{ fontSize: 13, color: C.info, cursor: "pointer" }} onClick={() => setPage("roadmap")}>View all →</span>
            </div>
            {modules.map(m => (
              <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: m.status === "completed" ? C.success : m.status === "active" ? C.yellow : C.light,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, flexShrink: 0,
                }}>
                  {m.status === "completed" ? "✓" : m.status === "active" ? "▶" : "🔒"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: m.status === "locked" ? C.gray : C.dark }}>{m.name}</div>
                  {m.status !== "locked" && (
                    <div style={{ height: 4, background: C.light, borderRadius: 4, marginTop: 4 }}>
                      <div style={{ height: 4, width: `${m.pct}%`, background: m.status === "completed" ? C.success : C.yellow, borderRadius: 4 }} />
                    </div>
                  )}
                </div>
                {m.status !== "locked" && <span style={{ fontSize: 12, color: C.gray }}>{m.pct}%</span>}
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: C.dark }}>✅ Today's Tasks</div>
              <Badge color={C.yellow}>4 remaining</Badge>
            </div>
            {todayTasks.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < todayTasks.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <span style={{ fontSize: 20 }}>{t.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.dark }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: C.gray }}>{t.label} · {t.time}</div>
                </div>
                <Btn style={{ padding: "5px 12px", fontSize: 12 }} onClick={() => setPage("tasks")}>Start</Btn>
              </div>
            ))}
          </Card>
        </div>
        <div style={{
          marginTop: 20, background: C.dark, borderRadius: 16, padding: "20px 28px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ color: C.yellow, fontWeight: 700, fontSize: 16 }}>📝 Weekly Test — Sunday</div>
            <div style={{ color: "#9CA3AF", fontSize: 14, marginTop: 4 }}>JavaScript Fundamentals · MCQ + Coding + Project</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: C.white, fontSize: 22, fontWeight: 800 }}>3</div>
              <div style={{ color: C.gray, fontSize: 11 }}>days</div>
            </div>
            <Btn onClick={() => setPage("tests")} style={{ background: C.yellow }}>Prepare Now</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 9: ROADMAP ─────────────────────────────────────────────────────────
function Roadmap({ setPage }) {
  const nodes = [
    { id: 1, name: "HTML", status: "completed", module: "Web Basics", topics: ["Tags & Elements", "Forms", "Tables", "Semantic HTML"] },
    { id: 2, name: "CSS", status: "completed", module: "Styling", topics: ["Box Model", "Flexbox", "Grid", "Animations"] },
    { id: 3, name: "JavaScript", status: "active", module: "Programming", topics: ["Variables", "Functions", "DOM", "Async/Await"] },
    { id: 4, name: "React", status: "locked", module: "Framework", topics: ["Components", "Hooks", "State", "Router"] },
    { id: 5, name: "Projects", status: "locked", module: "Portfolio", topics: ["Todo App", "Weather App", "Netflix Clone"] },
    { id: 6, name: "Interview Prep", status: "locked", module: "Career", topics: ["DSA", "System Design", "Mock Interviews"] },
  ];
  const statusColor = { completed: C.success, active: C.yellow, locked: C.light };
  const statusText = { completed: "#fff", active: C.dark, locked: C.gray };
  return (
    <div style={{ background: C.light, minHeight: "100vh", padding: "32px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.dark, marginBottom: 4 }}>Your Roadmap</h1>
        <p style={{ color: C.gray, marginBottom: 32 }}>Frontend Developer · 6 months · JavaScript focus</p>
        {nodes.map((node, i) => (
          <div key={node.id} style={{ display: "flex", gap: 20, marginBottom: 16, alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: statusColor[node.status],
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, color: statusText[node.status], fontSize: 15,
                border: node.status === "active" ? `3px solid ${C.yellowDark}` : "3px solid transparent",
                boxShadow: node.status === "active" ? `0 0 0 4px ${C.yellow}44` : "none",
              }}>
                {node.status === "completed" ? "✓" : node.status === "active" ? "▶" : "🔒"}
              </div>
              {i < nodes.length - 1 && <div style={{ width: 2, height: 20, background: i < 2 ? C.success : C.border }} />}
            </div>
            <Card style={{ flex: 1, padding: "16px 20px", opacity: node.status === "locked" ? 0.65 : 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <Badge color={statusColor[node.status] === C.light ? C.gray : statusColor[node.status]}>{node.module}</Badge>
                  <div style={{ fontWeight: 800, fontSize: 18, color: C.dark, marginTop: 4 }}>{node.name}</div>
                </div>
                {node.status === "active" && (
                  <Btn onClick={() => setPage("tasks")} style={{ padding: "8px 16px" }}>Continue →</Btn>
                )}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {node.topics.map(t => (
                  <span key={t} style={{ background: C.light, color: C.gray, borderRadius: 6, padding: "3px 10px", fontSize: 12 }}>{t}</span>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE 10: DAILY TASKS ─────────────────────────────────────────────────────
function DailyTasks({ setPage }) {
  const [done, setDone] = useState([]);
  const tasks = [
    { id: 1, type: "Read", icon: "📖", title: "Understanding JavaScript Closures", desc: "Learn how closures work and why they're essential in JS.", resource: "MDN Web Docs", duration: "20 min", diff: "Intermediate" },
    { id: 2, type: "Watch", icon: "🎥", title: "Async/Await Deep Dive", desc: "A visual explanation of promises and async/await patterns.", resource: "YouTube – Fireship", duration: "35 min", diff: "Intermediate" },
    { id: 3, type: "Practice", icon: "💻", title: "Solve 10 Array Problems", desc: "Filter, map, reduce practice on LeetCode easy problems.", resource: "LeetCode", duration: "45 min", diff: "Easy" },
    { id: 4, type: "Quiz", icon: "📝", title: "JS Fundamentals Quiz", desc: "15 questions covering variables, scopes, and functions.", resource: "SprintMap Quiz", duration: "15 min", diff: "Beginner" },
  ];
  const diffColor = { Easy: C.success, Beginner: C.success, Intermediate: C.info, Hard: C.danger };
  return (
    <div style={{ background: C.light, minHeight: "100vh", padding: "32px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.dark, marginBottom: 4 }}>Today's Tasks</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{ flex: 1, height: 8, background: C.border, borderRadius: 8 }}>
            <div style={{ height: 8, width: `${(done.length / tasks.length) * 100}%`, background: C.success, borderRadius: 8, transition: "width 0.3s" }} />
          </div>
          <span style={{ color: C.gray, fontSize: 13 }}>{done.length}/{tasks.length} done</span>
        </div>
        {tasks.map(t => (
          <Card key={t.id} style={{ marginBottom: 14, opacity: done.includes(t.id) ? 0.6 : 1 }}>
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ fontSize: 32, flexShrink: 0 }}>{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <Badge>{t.type}</Badge>
                  <Badge color={diffColor[t.diff]}>{t.diff}</Badge>
                  <span style={{ fontSize: 12, color: C.gray }}>⏱ {t.duration}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 4 }}>{done.includes(t.id) ? "✓ " : ""}{t.title}</div>
                <div style={{ fontSize: 13, color: C.gray, marginBottom: 10 }}>{t.desc}</div>
                <div style={{ fontSize: 12, color: C.info }}>📚 {t.resource}</div>
              </div>
            </div>
            {!done.includes(t.id) && (
              <div style={{ display: "flex", gap: 8, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                <Btn onClick={() => setDone([...done, t.id])} style={{ padding: "7px 16px" }}>✓ Complete</Btn>
                <Btn variant="outline" style={{ padding: "7px 14px" }}>Skip</Btn>
                <Btn variant="ghost" style={{ padding: "7px 14px" }}>🔖 Save</Btn>
              </div>
            )}
          </Card>
        ))}
        {done.length === tasks.length && (
          <div style={{ marginTop: 24, background: C.success + "22", border: `2px solid ${C.success}`, borderRadius: 16, padding: 24, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
            <div style={{ fontWeight: 800, fontSize: 18, color: C.dark }}>All tasks complete!</div>
            <div style={{ color: C.gray, marginTop: 4 }}>You've earned +50 XP today. Come back tomorrow!</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PAGE 11: WEEKLY TESTS ────────────────────────────────────────────────────
function WeeklyTests() {
  const [section, setSection] = useState("overview");
  const [answers, setAnswers] = useState({});
  const mcqs = [
    { q: "What does `typeof null` return in JavaScript?", opts: ["null", "undefined", "object", "string"], correct: 2 },
    { q: "Which method adds an element at the end of an array?", opts: ["push()", "pop()", "shift()", "splice()"], correct: 0 },
    { q: "What is the output of `0.1 + 0.2 === 0.3` in JS?", opts: ["true", "false", "undefined", "NaN"], correct: 1 },
    { q: "Which keyword creates a block-scoped variable?", opts: ["var", "let", "function", "global"], correct: 1 },
  ];
  return (
    <div style={{ background: C.light, minHeight: "100vh", padding: "32px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.dark, marginBottom: 4 }}>Weekly Test</h1>
        <p style={{ color: C.gray, marginBottom: 24 }}>JavaScript Fundamentals · Sunday · 90 minutes</p>
        {section === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Section A", title: "20 MCQs", desc: "Multiple choice questions", time: "30 min", icon: "📝" },
                { label: "Section B", title: "2 Coding Problems", desc: "Solve in-browser", time: "40 min", icon: "💻" },
                { label: "Section C", title: "Mini Project", desc: "Build a small component", time: "15 min", icon: "🏗️" },
                { label: "Section D", title: "AI Review", desc: "Submit for AI feedback", time: "5 min", icon: "🤖" },
              ].map(s => (
                <Card key={s.label}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <Badge>{s.label}</Badge>
                  <div style={{ fontWeight: 700, fontSize: 16, color: C.dark, margin: "8px 0 4px" }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: C.gray, marginBottom: 8 }}>{s.desc}</div>
                  <div style={{ fontSize: 12, color: C.info }}>⏱ {s.time}</div>
                </Card>
              ))}
            </div>
            <Btn onClick={() => setSection("mcq")} style={{ padding: "12px 28px" }}>Start Test →</Btn>
          </div>
        )}
        {section === "mcq" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: C.dark }}>Section A — Multiple Choice</div>
              <Badge color={C.danger}>⏱ 29:45 remaining</Badge>
            </div>
            {mcqs.map((q, qi) => (
              <Card key={qi} style={{ marginBottom: 20 }}>
                <div style={{ fontWeight: 600, color: C.dark, marginBottom: 14 }}>Q{qi + 1}. {q.q}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {q.opts.map((opt, oi) => (
                    <button key={oi} onClick={() => setAnswers({ ...answers, [qi]: oi })} style={{
                      textAlign: "left", padding: "10px 14px", borderRadius: 10,
                      border: `1.5px solid ${answers[qi] === oi ? C.yellow : C.border}`,
                      background: answers[qi] === oi ? C.yellow + "22" : C.white,
                      color: C.dark, cursor: "pointer", fontSize: 14,
                    }}>
                      <span style={{ fontWeight: 600, marginRight: 8 }}>{["A", "B", "C", "D"][oi]}.</span> {opt}
                    </button>
                  ))}
                </div>
              </Card>
            ))}
            <Btn onClick={() => setSection("results")} style={{ padding: "12px 24px" }} disabled={Object.keys(answers).length < mcqs.length}>
              Submit Section A →
            </Btn>
          </div>
        )}
        {section === "results" && (
          <div>
            <Card style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 56, marginBottom: 8 }}>🏆</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: C.dark }}>
                {Math.round((Object.values(answers).filter((a, i) => a === mcqs[i]?.correct).length / mcqs.length) * 100)}%
              </div>
              <div style={{ color: C.gray, marginTop: 4 }}>Section A Score</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 20 }}>
                <div><div style={{ fontWeight: 700, color: C.success }}>Rank</div><div style={{ color: C.gray }}>Top 15%</div></div>
                <div><div style={{ fontWeight: 700, color: C.info }}>Correct</div><div style={{ color: C.gray }}>{Object.values(answers).filter((a, i) => a === mcqs[i]?.correct).length}/{mcqs.length}</div></div>
                <div><div style={{ fontWeight: 700, color: C.danger }}>Weak Area</div><div style={{ color: C.gray }}>JS Types</div></div>
              </div>
            </Card>
            <Card>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 12 }}>📊 AI Suggestions</div>
              <ul style={{ color: C.gray, fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
                <li>Review JavaScript type coercion and <code>typeof</code> operator</li>
                <li>Practice more problems on array methods</li>
                <li>Study floating-point precision issues in JS</li>
              </ul>
            </Card>
            <Btn style={{ marginTop: 20 }} onClick={() => setSection("overview")}>← Back to Test Overview</Btn>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PAGE 12: PROFILE ─────────────────────────────────────────────────────────
function Profile({ user }) {
  const stats = [
    { label: "Tests Taken", value: "8", icon: "📝" },
    { label: "Tasks Completed", value: "94", icon: "✅" },
    { label: "Streak", value: "14d", icon: "🔥" },
    { label: "Projects Built", value: "2", icon: "🏗️" },
  ];
  const badges = [
    { icon: "🔥", name: "7-Day Streak", earned: true },
    { icon: "⚡", name: "Speed Learner", earned: true },
    { icon: "🎯", name: "Perfect Score", earned: false },
    { icon: "🏆", name: "Top 10%", earned: true },
    { icon: "🌟", name: "Roadmap Hero", earned: false },
    { icon: "💻", name: "Code Warrior", earned: false },
  ];
  return (
    <div style={{ background: C.light, minHeight: "100vh", padding: "32px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Card style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, fontWeight: 800, color: C.dark, flexShrink: 0,
          }}>{user?.name?.slice(0, 2).toUpperCase()}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 20, color: C.dark }}>{user?.name}</div>
            <div style={{ color: C.gray, fontSize: 14 }}>{user?.email}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Badge color={C.info}>Frontend Developer</Badge>
              <Badge color={C.success}>JavaScript</Badge>
            </div>
          </div>
          <Btn variant="outline" style={{ padding: "8px 16px", fontSize: 13 }}>Edit Profile</Btn>
        </Card>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
          {stats.map(s => (
            <Card key={s.label} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 22, color: C.dark, marginTop: 4 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.gray }}>{s.label}</div>
            </Card>
          ))}
        </div>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, color: C.dark, marginBottom: 14 }}>📚 Learning Details</div>
          {[["Goal", "Frontend Developer"], ["Languages", "JavaScript, Python"], ["Hours/Day", "2 hours"], ["Deadline", "6 Months"], ["Overall Progress", "62%"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ color: C.gray, fontSize: 14 }}>{k}</span>
              <span style={{ color: C.dark, fontWeight: 500, fontSize: 14 }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: C.dark, marginBottom: 14 }}>🏅 Badges</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {badges.map(b => (
              <div key={b.name} style={{
                textAlign: "center", padding: 14, borderRadius: 12,
                background: b.earned ? C.yellow + "22" : C.light,
                border: `1.5px solid ${b.earned ? C.yellow : C.border}`,
                opacity: b.earned ? 1 : 0.5,
              }}>
                <div style={{ fontSize: 28 }}>{b.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: b.earned ? "#92620A" : C.gray, marginTop: 4 }}>{b.name}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SprintMap() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [goal, setGoal] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "landing": return <Landing setPage={setPage} />;
      case "signup": return <Signup setPage={setPage} setUser={setUser} />;
      case "login": return <Login setPage={setPage} setUser={setUser} />;
      case "goal": return <GoalSelection setPage={setPage} setGoal={setGoal} />;
      case "language": return <LanguageSelection setPage={setPage} />;
      case "assessment": return <SkillAssessment setPage={setPage} />;
      case "schedule": return <StudySchedule setPage={setPage} />;
      case "dashboard": return <Dashboard setPage={setPage} user={user || { name: "Demo User" }} />;
      case "roadmap": return <Roadmap setPage={setPage} />;
      case "tasks": return <DailyTasks setPage={setPage} />;
      case "tests": return <WeeklyTests setPage={setPage} />;
      case "profile": return <Profile user={user || { name: "Demo User", email: "demo@sprintmap.dev" }} setPage={setPage} />;
      default: return <Landing setPage={setPage} />;
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: C.cream, minHeight: "100vh" }}>
      <TopNav page={page} setPage={setPage} user={user} />
      {renderPage()}
    </div>
  );
}