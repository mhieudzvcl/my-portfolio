import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  type Lang,
} from "../data/portfolio";

interface ResumeModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export function ResumeModal({ open, lang, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const featuredForCv = PROJECTS.slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col border border-[var(--border-rule)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Chrome */}
        <div className="no-print flex items-center justify-between border-b border-[var(--border-rule)] bg-[var(--bg-canvas)] px-5 py-3.5">
          <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            CURRICULUM VITAE // {PROFILE.name.toUpperCase()}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{lang === "en" ? "Print / Save PDF" : "In / Lưu PDF"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center border border-[var(--border-rule)] p-1.5 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              aria-label="Close CV"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 CV Body */}
        <div className="flex-1 overflow-y-auto bg-[var(--bg-subtle)] p-4 sm:p-8">
          <article
            id="printable-cv-sheet"
            className="mx-auto max-w-[794px] border border-[var(--border-rule)] bg-white p-7 text-[#141413] sm:p-10"
          >
            {/* Header */}
            <header className="border-b-2 border-[#141413] pb-4">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-[#141413]">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-0.5 text-sm font-medium text-[#3f3e39]">
                    {PROFILE.role[lang]}
                  </p>
                </div>
                <div className="font-mono-tech text-[11px] leading-5 text-[#4e4d47] sm:text-right">
                  <div>{PROFILE.location[lang]}</div>
                  <div>
                    {PROFILE.links.email} · {PROFILE.links.phone}
                  </div>
                  <div>github.com/mhieudzvcl · linkedin.com/in/huynh-minh-hieu</div>
                </div>
              </div>
            </header>

            {/* Summary */}
            <section className="mt-4">
              <h2 className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                {lang === "en" ? "Professional Summary" : "Tóm tắt Hồ sơ"}
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-[#2b2a27]">
                {PROFILE.bio[lang][0]} {PROFILE.bio[lang][1]}
              </p>
            </section>

            {/* Work Experience */}
            <section className="mt-5">
              <h2 className="border-b border-[#dcd9cf] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                {lang === "en" ? "Work Experience" : "Kinh nghiệm Làm việc"}
              </h2>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="mt-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-sm font-semibold text-[#141413]">
                      {exp.company} — {exp.role}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#55544e]">
                      {exp.period[lang]}
                    </div>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-5 text-[#2b2a27]">
                    {exp.highlights[lang].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Education */}
            <section className="mt-5">
              <h2 className="border-b border-[#dcd9cf] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                {lang === "en" ? "Education" : "Học vấn"}
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-semibold text-[#141413]">
                  {PROFILE.education.school[lang]}
                </div>
                <div className="font-mono-tech text-[11px] text-[#55544e]">
                  {PROFILE.education.period[lang]}
                </div>
              </div>
              <div className="text-xs text-[#2b2a27]">
                {PROFILE.education.degree[lang]}
              </div>
              <div className="mt-0.5 text-xs text-[#55544e]">
                {PROFILE.education.note[lang]}
              </div>
            </section>

            {/* Key Projects */}
            <section className="mt-5">
              <h2 className="border-b border-[#dcd9cf] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                {lang === "en" ? "Selected Projects" : "Dự án Tiêu biểu"}
              </h2>
              <div className="mt-2.5 space-y-2.5">
                {featuredForCv.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#141413]">
                        {proj.title}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#55544e]">
                        {proj.highlightMetric[lang]}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-5 text-[#2b2a27]">
                      {proj.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications & Technical Skills */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <section>
                <h2 className="border-b border-[#dcd9cf] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                  {lang === "en" ? "Certifications" : "Chứng chỉ"}
                </h2>
                <ul className="mt-2 space-y-1 text-xs leading-5 text-[#2b2a27]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.name} className="flex justify-between gap-2">
                      <span>
                        <strong className="font-medium">{c.name}</strong> ({c.code})
                      </span>
                      <span className="shrink-0 font-mono-tech text-[10px] text-[#55544e]">
                        {c.badgeText[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="border-b border-[#dcd9cf] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55544e]">
                  {lang === "en" ? "Technical Skills" : "Kỹ năng Kỹ thuật"}
                </h2>
                <div className="mt-2 space-y-1 text-xs leading-5 text-[#2b2a27]">
                  {SKILL_DOMAINS.map((s) => (
                    <div key={s.index}>
                      <span className="font-semibold">{s.domain[lang]}: </span>
                      <span>{s.items.slice(0, 6).join(", ")}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
