"use client";

import { useState } from "react";

type PathwayId = "g7-form1" | "olevel-alevel" | "tertiary";
type ResultRow = { subject: string; grade: string };

const pathways: {
  id: PathwayId;
  icon: string;
  title: string;
  detail: string;
  authority: string;
}[] = [
  {
    id: "g7-form1",
    icon: "7 → 1",
    title: "Grade 7 → Form 1",
    detail: "Primary to secondary placement using Grade 7 units.",
    authority: "ZIMSEC",
  },
  {
    id: "olevel-alevel",
    icon: "O → A",
    title: "O-Level → A-Level",
    detail: "Form 4 to Lower 6 subject pathway.",
    authority: "ZIMSEC / Cambridge",
  },
  {
    id: "tertiary",
    icon: "A → U",
    title: "High School → Tertiary",
    detail: "A-Level or O-Level to university or polytechnic.",
    authority: "ZIMSEC / Cambridge / HEXCO",
  },
];

const subjectOptions = [
  "English",
  "Mathematics",
  "Shona",
  "Ndebele",
  "Science",
  "Combined Science",
  "Biology",
  "Chemistry",
  "Physics",
  "Geography",
  "History",
  "Economics",
  "Accounting",
  "Business Studies",
  "Agriculture",
  "Computer Science",
];
const grades = ["A*", "A", "B", "C", "D", "E", "F", "G", "U", "1", "2", "3", "4"];
const provinces = [
  "Bulawayo",
  "Harare",
  "Manicaland",
  "Mashonaland Central",
  "Mashonaland East",
  "Mashonaland West",
  "Masvingo",
  "Matabeleland North",
  "Matabeleland South",
  "Midlands",
];

export default function Home() {
  const [pathway, setPathway] = useState<PathwayId | null>(null);
  const [rows, setRows] = useState<ResultRow[]>([
    { subject: "", grade: "" },
    { subject: "", grade: "" },
    { subject: "", grade: "" },
  ]);
  const [province, setProvince] = useState("");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const selected = pathways.find((item) => item.id === pathway);
  const choosePathway = (nextPathway: PathwayId | null) => {
    setPathway(nextPathway);
    setChecked(false);
    setError("");
  };
  const handlePathwayChange = (value: string) => {
    const nextPathway = pathways.find((item) => item.id === value);
    choosePathway(nextPathway?.id ?? null);
  };
  const setRow = (index: number, key: keyof ResultRow, value: string) => {
    setRows((current) =>
      current.map((row, i) => (i === index ? { ...row, [key]: value } : row)),
    );
  };
  const checkPathway = () => {
    setError("");
    if (!pathway) {
      setError("Choose an academic pathway to continue.");
      return;
    }

    const completed = rows.filter((row) => row.subject && row.grade);
    const minimum = pathway === "g7-form1" ? 3 : pathway === "tertiary" ? 3 : 5;
    if (completed.length < minimum) {
      setError(`Enter at least ${minimum} subject results for this pathway.`);
      return;
    }

    setChecked(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#apply" aria-label="DzidzoEduPath home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <rect width="64" height="64" rx="14" fill="currentColor" />
                <path d="m12 26 20-9 20 9-20 9-20-9Z" fill="white" />
                <path
                  d="M20 30v9c0 3 5.4 6 12 6s12-3 12-6v-9"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path d="M50 27v11" stroke="#d9b64a" strokeWidth="3" strokeLinecap="round" />
                <circle cx="50" cy="41" r="2.6" fill="#d9b64a" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">DzidzoEduPath</span>
              <span className="brand-sub">Admissions &amp; Verification</span>
            </span>
          </a>
          <div className="header-actions">
            <span className="pill pill-warn">
              <span className="dot" aria-hidden="true" />
              Verified data connection unavailable
            </span>
          </div>
        </div>
        <nav className="tabs wrap" aria-label="Page sections">
          <a className="tab is-active" href="#apply">
            Apply
          </a>
          <a className="tab" href="#pathways">
            Pathways
          </a>
          <a className="tab" href="#privacy">
            Data &amp; privacy
          </a>
        </nav>
      </header>

      <main id="main" className="wrap main-content">
        <div className="view">
          <section id="apply" className="panel">
            <div className="panel-head">
              <div>
                <h1>Check your eligibility</h1>
                <p className="lede">
                  Choose a transition, enter sanitized results, and review provisional guidance.
                  Every placement requires official candidate verification.
                </p>
              </div>
              <span className="pill pill-warn">Unverified dataset</span>
            </div>
            <ol className="steps" aria-label="Eligibility check progress">
              <li className={`step ${pathway ? "is-done" : "is-active"}`}>
                <span className="step-num">1</span>Pathway
              </li>
              <li className={`step ${pathway ? (checked ? "is-done" : "is-active") : ""}`}>
                <span className="step-num">2</span>Results
              </li>
              <li className={`step ${checked ? "is-active" : ""}`}>
                <span className="step-num">3</span>Preferences
              </li>
              <li className="step">
                <span className="step-num">4</span>Review
              </li>
            </ol>
          </section>

          <section id="pathways" className="panel">
            <div className="panel-head">
              <div>
                <h2>Academic pathway</h2>
                <p className="hint">Choose a pathway to unlock the results form.</p>
              </div>
            </div>
            <div className="field pathway-select-field">
              <label htmlFor="pathway-select">Choose your academic pathway</label>
              <select
                className="select"
                id="pathway-select"
                value={pathway ?? ""}
                onChange={(event) => handlePathwayChange(event.target.value)}
              >
                <option value="">Select a pathway to begin</option>
                {pathways.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="pathway-grid">
              {pathways.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pathway-card ${pathway === item.id ? "is-selected" : ""}`}
                  aria-pressed={pathway === item.id}
                  onClick={() => choosePathway(item.id)}
                >
                  <span className="pathway-icon">{item.icon}</span>
                  <span className="pathway-title">{item.title}</span>
                  <span className="pathway-desc">{item.detail}</span>
                  <span className="pathway-tag">{item.authority}</span>
                </button>
              ))}
            </div>
          </section>

          {!pathway ? (
            <section className="panel panel-flat">
              <div className="empty">
                <h3>Start by choosing a pathway</h3>
                <p>Your results are used only for the selected transition.</p>
              </div>
            </section>
          ) : (
            <>
              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>Your results</h2>
                    <p className="hint">
                      Enter subjects and grades only. Do not enter names, candidate IDs, phone
                      numbers, or addresses.
                    </p>
                  </div>
                </div>

                <div className="grid-2">
                  <div className="field">
                    <span className="field-label">Academic pathway</span>
                    <span className="mono">{selected?.title}</span>
                  </div>
                  <div className="field">
                    <span className="field-label">Exam authority</span>
                    <span className="mono">{selected?.authority}</span>
                  </div>
                </div>

                <div className="results-heading">
                  <div>
                    <h3>Sanitized academic results</h3>
                    <p className="hint">Grade 7 uses units. O-Level and A-Level use grades.</p>
                  </div>
                  <button
                    className="btn btn-secondary btn-sm"
                    type="button"
                    onClick={() => setRows((current) => [...current, { subject: "", grade: "" }])}
                  >
                    + Add subject
                  </button>
                </div>

                <div className="result-rows">
                  {rows.map((row, index) => (
                    <div className="result-row" key={index}>
                      <span className="row-index" aria-hidden="true">
                        {index + 1}
                      </span>
                      <label className="sr-only" htmlFor={`subject-${index}`}>
                        Subject {index + 1}
                      </label>
                      <select
                        className="select"
                        id={`subject-${index}`}
                        value={row.subject}
                        onChange={(event) => setRow(index, "subject", event.target.value)}
                      >
                        <option value="">Select subject</option>
                        {subjectOptions.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                      <label className="sr-only" htmlFor={`grade-${index}`}>
                        Grade or unit {index + 1}
                      </label>
                      <select
                        className="select"
                        id={`grade-${index}`}
                        value={row.grade}
                        onChange={(event) => setRow(index, "grade", event.target.value)}
                      >
                        <option value="">Grade / unit</option>
                        {grades.map((grade) => (
                          <option key={grade} value={grade}>
                            {pathway === "g7-form1" && /^[1-4]$/.test(grade)
                              ? `Unit ${grade}`
                              : grade}
                          </option>
                        ))}
                      </select>
                      <button
                        className="icon-btn"
                        type="button"
                        aria-label={`Remove result ${index + 1}`}
                        onClick={() =>
                          setRows((current) =>
                            current.length > 1 ? current.filter((_, i) => i !== index) : current,
                          )
                        }
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <p className="field-note">
                  Enter at least {pathway === "olevel-alevel" ? 5 : 3} completed subject results.
                </p>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>Preferences</h2>
                    <p className="hint">
                      Preferences cannot change academic eligibility.
                    </p>
                  </div>
                </div>
                <div className="grid-2">
                  <div className="field">
                    <label htmlFor="province">Preferred province (optional)</label>
                    <select
                      className="select"
                      id="province"
                      value={province}
                      onChange={(event) => setProvince(event.target.value)}
                    >
                      <option value="">Any province</option>
                      {provinces.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="notice">
                    <strong>Protect your privacy</strong>
                    Never enter a full name, National ID, birth certificate number, address, or
                    phone number.
                  </div>
                </div>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>Verification &amp; guidance</h2>
                    <p className="hint">
                      Only the examinations gateway can confirm a candidate. This service never
                      self-verifies.
                    </p>
                  </div>
                </div>
                <div className="verif-box">
                  <code className="verif-token">[VERIFICATION_STATUS: UNVERIFIED]</code>
                  <span>
                    The verified institutional cut-off dataset is not connected in this build, so
                    no institution match or admission decision can be made.
                  </span>
                </div>
                <div className="actions">
                  <button type="button" className="btn btn-primary" onClick={checkPathway}>
                    Check eligibility
                  </button>
                </div>
                {error && (
                  <p className="notice notice-danger" role="alert">
                    {error}
                  </p>
                )}
                {checked && selected && (
                  <section className="eligibility-result" aria-live="polite">
                    <span className="eyebrow">ELIGIBILITY SUMMARY</span>
                    <h3>Provisional — verification required</h3>
                    <p>
                      The verified institutional cut-off dataset is unavailable, so no institution
                      or programme matches can be produced from these results.
                    </p>
                    <h4>Next steps</h4>
                    <ol>
                      <li>Submit a free unified application through an official channel.</li>
                      <li>Complete candidate verification with {selected.authority}.</li>
                      <li>Track application updates through the official channel.</li>
                    </ol>
                  </section>
                )}
              </section>
            </>
          )}

          <section id="privacy" className="panel panel-flat privacy-panel">
            <h2>Data &amp; privacy</h2>
            <p>
              Academic entries are used only for this on-screen pathway demonstration and are not
              saved by this page. Never enter names, identity numbers, addresses, or phone numbers.
              Any eventual institution match must come from the verified DzidzoEduPath dataset.
            </p>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            <strong>Placements are provisional.</strong> Every match is subject to official ZIMSEC,
            Cambridge, or HEXCO candidate verification. DzidzoEduPath does not guarantee admission.
          </p>
          <p className="footer-meta">
            Applications and official result checks are free for students. Never enter names,
            identity numbers, addresses, or phone numbers.
          </p>
        </div>
      </footer>
    </>
  );
}
