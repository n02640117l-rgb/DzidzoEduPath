"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, GraduationCap, LockKeyhole, Search } from "lucide-react";

type Pathway = "Grade 7 to Form 1" | "O-Level to A-Level" | "A-Level/O-Level to Tertiary";

const SUBJECTS = ["Mathematics", "English", "Science", "Accounting", "Biology", "Chemistry", "Physics", "History"];

export default function Home() {
  const [pathway, setPathway] = useState<Pathway>("Grade 7 to Form 1");
  const [verification, setVerification] = useState("PENDING");
  const [subjects, setSubjects] = useState<string[]>(["Mathematics", "English", "Science"]);
  const [submitted, setSubmitted] = useState(false);

  const pathwayLabel = useMemo(() => pathway.replace(" to ", " → "), [pathway]);

  function toggleSubject(subject: string) {
    setSubjects((current) => current.includes(subject)
      ? current.filter((item) => item !== subject)
      : [...current, subject]);
  }

  function submitApplication() {
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen">
      <header className="border-b border-[#dfe7df] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#174b32] text-white">
              <GraduationCap size={22} />
            </div>
            <div>
              <div className="text-lg font-bold leading-tight text-[#174b32]">DzidzoEduPath</div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-[#758178]">ZIMBABWE</div>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-[#526057] md:flex">
            <a href="#pathways">Pathways</a>
            <a href="#admissions">Admissions</a>
            <button className="rounded-full border border-[#b8c5bb] px-5 py-2.5 text-[#174b32]">Help Centre</button>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#dfe7df] bg-[#eef4ed]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#2a6347] shadow-sm">
              <CheckCircle2 size={14} /> Free applications & result checks
            </div>
            <h1 className="max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-[#173723] md:text-6xl">
              Your next step,<br />made clear.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-[#5f6d64]">
              Find a school or training pathway matched to your results, across Zimbabwe.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#admissions" className="flex items-center gap-2 rounded-full bg-[#de7b32] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(191,101,38,.20)]">
                Check my pathway <ArrowRight size={16} />
              </a>
              <button className="flex items-center gap-2 rounded-full border border-[#bac7bd] bg-white px-6 py-3.5 text-sm font-bold text-[#274735]">
                <Search size={16} /> Browse institutions
              </button>
            </div>
          </div>

          <div className="relative mx-auto h-[300px] w-full max-w-[520px] overflow-hidden rounded-[28px] bg-[#c9d8c4] shadow-xl md:h-[390px]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,75,47,.06),rgba(14,75,47,.28))]" />
            <div className="absolute bottom-0 left-1/2 h-[70%] w-[55%] -translate-x-1/2 rounded-t-full bg-[#91aa86]" />
            <div className="absolute bottom-0 left-0 h-[62%] w-[42%] rounded-tr-[100px] bg-[#719168]" />
            <div className="absolute bottom-0 right-0 h-[58%] w-[45%] rounded-tl-[100px] bg-[#557c5b]" />
            <div className="absolute bottom-8 left-1/2 grid h-36 w-36 -translate-x-1/2 place-items-center rounded-full border-[12px] border-white/40 bg-[#174b32] text-white shadow-2xl">
              <GraduationCap size={58} />
            </div>
          </div>
        </div>
      </section>

      <section id="pathways" className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ad6435]">Choose your journey</p>
            <h2 className="mt-2 text-3xl font-black text-[#173723]">Admissions pathways</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {([
            ["01", "Grade 7 → Form 1", "Primary to secondary school placement"],
            ["02", "O-Level → A-Level", "Upper secondary subject combinations"],
            ["03", "A-Level / O-Level → Tertiary", "Universities and polytechnics"],
          ] as const).map(([number, title, description]) => (
            <button
              key={title}
              onClick={() => setPathway(title.includes("Tertiary") ? "A-Level/O-Level to Tertiary" : title.includes("A-Level") ? "O-Level to A-Level" : "Grade 7 to Form 1")}
              className="group rounded-2xl border border-[#dde5dd] bg-white p-6 text-left transition hover:-translate-y-1 hover:border-[#96ad9b] hover:shadow-lg"
            >
              <div className="mb-8 text-xs font-black text-[#d4773e]">{number}</div>
              <h3 className="text-xl font-black text-[#1d3d2b]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#738077]">{description}</p>
              <ArrowRight className="mt-6 text-[#6d8173] transition group-hover:translate-x-1" size={18} />
            </button>
          ))}
        </div>
      </section>

      <section id="admissions" className="border-t border-[#e1e7e1] bg-white py-14">
        <div class="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-[24px] border border-[#dde6de] bg-[#fbfcfa] p-5 shadow-[0_20px_50px_rgba(31,61,43,.08)] md:p-8">
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad6435]">Eligibility check</p>
                <h2 className="mt-2 text-2xl font-black text-[#173723]">{pathwayLabel}</h2>
              </div>
              <LockKeyhole className="text-[#8ba092]" size={20} />
            </div>

            <label className="block text-sm font-bold text-[#425247]">Academic pathway</label>
            <div className="relative mt-2">
              <select
                value={pathway}
                onChange={(event) => setPathway(event.target.value as Pathway)}
                className="w-full appearance-none rounded-xl border border-[#ccd7ce] bg-white px-4 py-3.5 text-sm font-semibold outline-none focus:border-[#4b8060]"
              >
                <option>Grade 7 to Form 1</option>
                <option>O-Level to A-Level</option>
                <option>A-Level/O-Level to Tertiary</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-3.5 text-[#718078]" size={18} />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-bold text-[#425247]">Subjects or areas of interest</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUBJECTS.map((subject) => (
                  <button
                    key={subject}
                    onClick={() => toggleSubject(subject)}
                    className={`rounded-full border px-3 py-2 text-xs font-bold ${subjects.includes(subject) ? "border-[#47745a] bg-[#e7efe8] text-[#315640]" : "border-[#d7dfd8] bg-white text-[#78837b]"}`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-bold text-[#425247]">Candidate verification status</label>
              <div className="relative mt-2">
                <select value={verification} onChange={(event) => setVerification(event.target.value)} className="w-full appearance-none rounded-xl border border-[#ccd7ce] bg-white px-4 py-3.5 text-sm font-semibold outline-none">
                  <option>PENDING</option>
                  <option>CONFIRMED</option>
                  <option>MISMATCH</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-3.5 text-[#718078]" size={18} />
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#e6dacd] bg-[#fffaf3] p-4 text-sm leading-6 text-[#725e49]">
              <strong>Privacy notice:</strong> Do not enter names, National ID numbers, birth certificate numbers, addresses, or phone numbers.
            </div>

            <button onClick={submitApplication} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#174b32] px-5 py-4 text-sm font-bold text-white">
              Find eligible institutions <ArrowRight size={17} />
            </button>

            {submitted && (
              <div className="mt-6 rounded-xl border border-[#cbd9ce] bg-[#edf4ed] p-5">
                <p className="font-black text-[#264936]">Eligibility summary</p>
                {verification === "CONFIRMED" ? (
                  <p className="mt-2 text-sm leading-6 text-[#5d6d62]">Matches can only be shown from the verified central institution dataset. Institutional availability and cut-offs remain subject to final verification.</p>
                ) : (
                  <p className="mt-2 text-sm leading-6 text-[#7a5d42]">The application remains frozen/provisional. Complete ZIMSEC, Cambridge, or HEXCO candidate verification before placement or admission can be confirmed.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#dfe7df] bg-[#f6f8f5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-[#69756d] md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 DzidzoEduPath Zimbabwe</p>
          <p>Placements are provisional until official examination authority verification.</p>
        </div>
      </footer>
    </main>
  );
}
