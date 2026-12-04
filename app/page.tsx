"use client";

import { useState } from "react";

type PathwayId = "g7-form1" | "olevel-alevel" | "tertiary";
type ResultRow = { subject: string; grade: string };

const pathways: { id: PathwayId; icon: string; title: string; detail: string; authority: string }[] = [
  { id: "g7-form1", icon: "7 → 1", title: "Grade 7 → Form 1", detail: "Primary to secondary placement using Grade 7 units.", authority: "ZIMSEC" },
  { id: "olevel-alevel", icon: "O → A", title: "O-Level → A-Level", detail: "Form 4 to Lower 6 subject pathway.", authority: "ZIMSEC / Cambridge" },
  { id: "tertiary", icon: "A → U", title: "High School → Tertiary", detail: "A-Level or O-Level to university or polytechnic.", authority: "ZIMSEC / Cambridge / HEXCO" },
];
const subjectOptions = ["English", "Mathematics", "Shona", "Ndebele", "Science", "Combined Science", "Biology", "Chemistry", "Physics", "Geography", "History", "Economics", "Accounting", "Business Studies", "Agriculture", "Computer Science"];
const grades = ["A*", "A", "B", "C", "D", "E", "F", "G", "U", "1", "2", "3", "4"];

export default function Home() {
  const [pathway, setPathway] = useState<PathwayId | null>(null);
  const [rows, setRows] = useState<ResultRow[]>([{ subject: "", grade: "" }, { subject: "", grade: "" }, { subject: "", grade: "" }]);
  const [province, setProvince] = useState("");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const selected = pathways.find((item) => item.id === pathway);
  const setRow = (index: number, key: keyof ResultRow, value: string) => {
    setRows((current) => current.map((row, i) => i === index ? { ...row, [key]: value } : row));
  };
  const checkPathway = () => {
    setError("");
    if (!pathway) { setError("Choose an academic pathway to continue."); return; }
    const completed = rows.filter((row) => row.subject && row.grade);
    const minimum = pathway === "g7-form1" ? 3 : pathway === "tertiary" ? 3 : 5;
    if (completed.length < minimum) { setError(`Enter at least ${minimum} subject results for this pathway.`); return; }
    setChecked(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="DzidzoEduPath home">
            <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="currentColor"/><path d="m12 26 20-9 20 9-20 9-20-9Z" fill="white"/><path d="M20 30v9c0 3 5.4 6 12 6s12-3 12-6v-9" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/><path d="M50 27v11" stroke="#d9b64a" strokeWidth="3" strokeLinecap="round"/><circle cx="50" cy="41" r="2.6" fill="#d9b64a"/></svg></span>
            <span className="brand-text"><strong>DzidzoEduPath</strong><small>Admissions &amp; Verification</small></span>
          </a>
          <span className="pill pill-warn"><span className="dot"/> Verified data connection unavailable</span>
        </div>
        <nav className="tabs wrap" aria-label="Page sections">
          <a className="tab is-active" href="#apply">Apply</a>
          <a className="tab" href="#pathways">Pathways</a>
          <a className="tab" href="#privacy">Data &amp; privacy</a>
        </nav>
      </header>

      <div className="banner banner-warn"><span className="banner-dot"/><span><strong>Provisional guidance only.</strong> Matches and placements require official ZIMSEC, Cambridge, or HEXCO verification. Admission is never guaranteed.</span></div>

      <main id="main" className="wrap main-content">
        <section className="panel intro" id="top">
          <div>
            <span className="eyebrow">FREE APPLICATIONS &amp; RESULT CHECKS</span>
            <h1>Your next education step, made clearer.</h1>
            <p className="lede">Explore Zimbabwean education pathways using sanitized academic results. No names or identity details are needed.</p>
            <a className="btn btn-primary" href="#apply">Start eligibility check <span aria-hidden="true">→</span></a>
          </div>
          <div className="intro-art" aria-hidden="true"><div className="hill hill-one"/><div className="hill hill-two"/><div className="hill hill-three"/><div className="cap">▱</div></div>
        </section>

        <section id="pathways" className="section-block">
          <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR JOURNEY</span><h2>Admissions pathways</h2></div></div>
          <div className="pathway-grid">
            {pathways.map((item) => <button key={item.id} type="button" className={`pathway-card ${pathway === item.id ? "is-selected" : ""}`} aria-pressed={pathway === item.id} onClick={() => { setPathway(item.id); setChecked(false); setError(""); }}>
              <span className="pathway-icon">{item.icon}</span><span className="pathway-tag">{item.authority}</span><strong>{item.title}</strong><span className="muted">{item.detail}</span>
            </button>)}
          </div>
        </section>

        <section id="apply" className="panel apply-panel">
          <div className="panel-head"><div><span className="eyebrow">ELIGIBILITY CHECK</span><h2>{selected?.title ?? "Start your pathway check"}</h2><p className="hint">Provide subjects and results only. Your entries stay in this browser session.</p></div><span className="lock-icon" aria-label="Privacy protected">⌑</span></div>
          <div className="steps"><span className={pathway ? "step done" : "step active"}>1 <b>Pathway</b></span><span className={pathway ? "step active" : "step"}>2 <b>Results</b></span><span className="step">3 <b>Guidance</b></span></div>
          <div className="field"><label htmlFor="pathway-select">Academic pathway</label><select className="select" id="pathway-select" value={pathway ?? ""} onChange={(event) => { setPathway((event.target.value || null) as PathwayId | null); setChecked(false); }}><option value="">Choose a pathway</option>{pathways.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>

          {pathway && <>
            <div className="results-heading"><div><h3>Sanitized academic results</h3><p className="hint">Grade 7 uses units. O-Level and A-Level use grades.</p></div><button className="btn btn-secondary btn-sm" type="button" onClick={() => setRows((current) => [...current, { subject: "", grade: "" }])}>+ Add subject</button></div>
            <div className="result-rows">{rows.map((row, index) => <div className="result-row" key={index}><span className="row-index">{index + 1}</span><label className="sr-only" htmlFor={`subject-${index}`}>Subject {index + 1}</label><select className="select" id={`subject-${index}`} value={row.subject} onChange={(event) => setRow(index, "subject", event.target.value)}><option value="">Select subject</option>{subjectOptions.map((subject) => <option key={subject}>{subject}</option>)}</select><label className="sr-only" htmlFor={`grade-${index}`}>Grade or unit {index + 1}</label><select className="select" id={`grade-${index}`} value={row.grade} onChange={(event) => setRow(index, "grade", event.target.value)}><option value="">Grade / unit</option>{grades.map((grade) => <option key={grade} value={grade}>{pathway === "g7-form1" && /^[1-4]$/.test(grade) ? `Unit ${grade}` : grade}</option>)}</select><button className="remove-btn" type="button" aria-label={`Remove result ${index + 1}`} onClick={() => setRows((current) => current.length > 1 ? current.filter((_, i) => i !== index) : current)}>×</button></div>)}</div>
            <div className="grid-2 preferences"><div className="field"><label htmlFor="province">Preferred province (optional)</label><select className="select" id="province" value={province} onChange={(event) => setProvince(event.target.value)}><option value="">Any province</option>{["Bulawayo", "Harare", "Manicaland", "Mashonaland Central", "Mashonaland East", "Mashonaland West", "Masvingo", "Matabeleland North", "Matabeleland South", "Midlands"].map((item) => <option key={item}>{item}</option>)}</select><small className="hint">Preferences cannot change eligibility.</small></div><div className="notice"><strong>Protect your privacy</strong>Never enter a full name, National ID, birth certificate number, address, or phone number.</div></div>
            <button type="button" className="btn btn-primary" onClick={checkPathway}>Check pathway eligibility <span aria-hidden="true">→</span></button>
            {error && <p className="notice notice-danger" role="alert">{error}</p>}
            {checked && <section className="eligibility-result" aria-live="polite"><span className="eyebrow">ELIGIBILITY SUMMARY</span><h3>Provisional — verification required</h3><p>Applicant, the verified institutional cut-off dataset is not connected in this build, so it cannot produce institution or programme matches. No admission decision can be made from these results here.</p><div className="verif-box"><code>[VERIFICATION_STATUS: UNVERIFIED]</code><span>Only an official ZIMSEC, Cambridge, or HEXCO check can confirm the qualification. This app cannot manually validate results.</span></div><h4>Next steps</h4><ol><li>Submit a free unified application online or through the offline application channel.</li><li>Complete official candidate verification with {selected?.authority}.</li><li>Track application updates through the official channel; Econet Bulk SMS and CAIMEx integration require the institutional service.</li></ol></section>}
          </>}
        </section>

        <section id="privacy" className="privacy-panel"><h2>Data &amp; privacy</h2><p>Do not share personal identity or contact details in this app. Academic entries are used only for this on-screen pathway demonstration and are not saved by this page. Any eventual institution match must come from the verified DzidzoEduPath dataset.</p></section>
      </main>
      <footer className="site-footer"><div className="wrap"><p><strong>Placements are provisional.</strong> Every match is subject to official ZIMSEC, Cambridge, or HEXCO candidate verification. DzidzoEduPath does not guarantee admission.</p><p className="footer-meta">Applications and official result checks are free for students. Never enter names, identity numbers, addresses, or phone numbers.</p></div></footer>
    </>
  );
}
