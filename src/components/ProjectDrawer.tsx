import { useEffect } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import type { Lang, ProjectItem } from "../data/portfolio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectDrawer({ project, lang, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-rule)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-rule)] px-6 py-4">
          <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            <span>CASE STUDY // {project.index}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 border border-[var(--border-rule)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            aria-label="Close project details"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
            <span className="border border-[var(--border-rule)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--ink-secondary)]">
              {project.categoryLabel[lang]}
            </span>
            <span className="border border-[var(--border-rule)] px-2 py-0.5 text-[var(--ink-muted)]">
              {project.status[lang]}
            </span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-2 font-serif-editorial text-lg italic text-[var(--ink-secondary)]">
            {project.subtitle[lang]}
          </p>

          {/* Verified Outcomes Grid */}
          <div className="mt-6 grid grid-cols-2 border-l border-t border-[var(--border-rule)] sm:grid-cols-4">
            {project.details.outcomes.map((metric) => (
              <div
                key={metric.label.en}
                className="border-b border-r border-[var(--border-rule)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {metric.label[lang]}
                </div>
                <div className="mt-1.5 font-mono-tech text-sm font-semibold text-[var(--ink-primary)]">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Context */}
          <div className="mt-7">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {lang === "en" ? "01 / Problem & Scope" : "01 / Bối cảnh & Phạm vi"}
            </h3>
            <p className="mt-2.5 text-sm leading-7 text-[var(--ink-secondary)]">
              {project.details.context[lang]}
            </p>
          </div>

          {/* Architecture Flow */}
          <div className="mt-7">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {lang === "en"
                ? "02 / System Architecture Flow"
                : "02 / Luồng Kiến trúc Hệ thống"}
            </h3>
            <div className="mt-3 border border-[var(--border-rule)] bg-[var(--bg-canvas)] p-4">
              <ol className="space-y-2.5">
                {project.architectureFlow.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 font-mono-tech text-xs leading-5 text-[var(--ink-primary)]"
                  >
                    <span className="mt-0.5 shrink-0 text-[var(--accent)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="border-l border-[var(--border-rule)] pl-3">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Engineering Implementation */}
          <div className="mt-7">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {lang === "en"
                ? "03 / Key Engineering Work"
                : "03 / Triển khai Kỹ thuật Chính"}
            </h3>
            <ul className="mt-3 space-y-3">
              {project.details.implementation[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-6 text-[var(--ink-secondary)]"
                >
                  <span className="mt-2.5 h-1 w-2 shrink-0 bg-[var(--ink-primary)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="mt-7 border-t border-[var(--border-rule)] pt-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {lang === "en" ? "Technologies" : "Công nghệ sử dụng"}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--border-rule)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex items-center justify-between border-t border-[var(--border-rule)] bg-[var(--bg-canvas)] px-6 py-4">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              <span>
                {lang === "en" ? "Open GitHub Repository" : "Mở kho mã nguồn GitHub"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="inline-flex items-center gap-2 border border-[var(--border-rule)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              <Lock className="h-3.5 w-3.5" />
              <span>
                {lang === "en"
                  ? "Private enterprise infrastructure project"
                  : "Dự án hạ tầng nội bộ doanh nghiệp"}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            {lang === "en" ? "Close" : "Đóng"}
          </button>
        </div>
      </div>
    </div>
  );
}
