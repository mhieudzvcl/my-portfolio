import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileText,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";
import avatarHieu from "./assets/avthieu.jpg";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  KEY_METRICS,
  NAV_SECTIONS,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  type Lang,
  type ProjectItem,
} from "./data/portfolio";
import { ProjectDrawer } from "./components/ProjectDrawer";
import { ResumeModal } from "./components/ResumeModal";
import { CommandPalette } from "./components/CommandPalette";

type ProjectFilter = "all" | "cloud" | "ai" | "network";

function useHoChiMinhClock() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeStr(formatted);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return timeStr;
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [cvOpen, setCvOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const localTime = useHoChiMinhClock();

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll-spy for left navigation rail
  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const filterTabs: { id: ProjectFilter; label: { en: string; vi: string }; count: number }[] =
    [
      { id: "all", label: { en: "All", vi: "Tất cả" }, count: PROJECTS.length },
      {
        id: "cloud",
        label: { en: "Cloud & DevSecOps", vi: "Cloud & DevSecOps" },
        count: PROJECTS.filter((p) => p.category === "cloud").length,
      },
      {
        id: "ai",
        label: { en: "AI & AIOps", vi: "AI & AIOps" },
        count: PROJECTS.filter((p) => p.category === "ai").length,
      },
      {
        id: "network",
        label: { en: "Networking & Security", vi: "Mạng & Bảo mật" },
        count: PROJECTS.filter((p) => p.category === "network").length,
      },
    ];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Top Architectural Status Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-rule)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
            <span className="font-semibold text-[var(--ink-primary)]">
              HUYNH MINH HIEU
            </span>
            <span className="hidden text-[var(--ink-muted)] sm:inline">
              // PORTFOLIO
            </span>
          </div>

          <div className="hidden items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)] md:flex">
            <MapPin className="h-3 w-3" />
            <span>HCMC, VN (UTC+7)</span>
            <span className="text-[var(--border-rule)]">|</span>
            <span className="tabular-nums text-[var(--ink-primary)]">
              {localTime || "--:--:--"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switch */}
            <div
              className="inline-flex border border-[var(--border-rule)] bg-[var(--bg-surface)] font-mono-tech text-[11px]"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("vi")}
                className={`px-2 py-1 transition-colors ${
                  lang === "vi"
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                VI
              </button>
            </div>

            {/* Theme Switch */}
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border-rule)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              aria-label="Toggle color theme"
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-1.5 border border-[var(--border-rule)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Horizontal Quick-Nav Strip */}
      <nav
        aria-label="Mobile sections"
        className="sticky top-11 z-30 flex overflow-x-auto border-b border-[var(--border-rule)] bg-[var(--bg-surface)] px-4 lg:hidden"
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`shrink-0 border-b-2 px-3 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-colors ${
                isActive
                  ? "border-[var(--ink-primary)] font-semibold text-[var(--ink-primary)]"
                  : "border-transparent text-[var(--ink-muted)]"
              }`}
            >
              {sec.index} {sec.label[lang]}
            </button>
          );
        })}
      </nav>

      {/* Main Swiss Two-Pane Split Grid */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* LEFT STICKY RAIL */}
        <aside className="flex flex-col justify-between border-b border-[var(--border-rule)] px-5 py-8 sm:px-8 lg:sticky lg:top-11 lg:col-span-4 lg:h-[calc(100vh-44px)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-10 lg:py-9">
          <div>
            {/* Identity Block */}
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden border border-[var(--border-rule)] bg-[var(--bg-subtle)]">
                <img
                  src={avatarHieu}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_28%]"
                />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                  {PROFILE.name}
                </h1>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {PROFILE.role[lang]}
                </p>
                <div className="mt-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  @{PROFILE.handle} · VNU-UIT
                </div>
              </div>
            </div>

            {/* Availability Line */}
            <div className="mt-5 inline-flex items-center gap-2 border border-[var(--border-rule)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
              <span className="h-1.5 w-1.5 bg-[var(--status-ok)]" />
              <span>{PROFILE.availability[lang]}</span>
            </div>

            <p className="mt-4 text-sm leading-6 text-[var(--ink-secondary)]">
              {PROFILE.tagline[lang]}
            </p>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{lang === "en" ? "View / Print CV" : "Xem / In CV"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[var(--border-rule)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                    <span>{lang === "en" ? "Email Copied" : "Đã sao chép"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                    <span>{lang === "en" ? "Copy Email" : "Chép Email"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Indexed Navigation (Desktop) */}
            <nav
              aria-label="Page sections"
              className="mt-9 hidden space-y-1 border-t border-[var(--border-rule)] pt-6 lg:block"
            >
              {NAV_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`group flex w-full items-center gap-3 py-1.5 text-left transition-colors ${
                      isActive
                        ? "text-[var(--ink-primary)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span className="font-mono-tech text-[11px]">
                      {sec.index}
                    </span>
                    <span
                      className={`h-px transition-all duration-200 ${
                        isActive
                          ? "w-8 bg-[var(--ink-primary)]"
                          : "w-3 bg-[var(--border-rule)] group-hover:w-6 group-hover:bg-[var(--ink-muted)]"
                      }`}
                    />
                    <span
                      className={`text-xs uppercase tracking-[0.14em] ${
                        isActive ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {sec.label[lang]}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Pinned Social Links */}
          <div className="mt-8 border-t border-[var(--border-rule)] pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-secondary)]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink-primary)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.links.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </aside>

        {/* RIGHT SCROLLABLE EDITORIAL CANVAS */}
        <main className="lg:col-span-8">
          {/* 01 / OVERVIEW */}
          <section
            id="overview"
            className="scroll-mt-12 border-b border-[var(--border-rule)] px-5 py-10 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              01 / {lang === "en" ? "Overview" : "Tổng quan"}
            </div>

            <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.14] tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl lg:text-[2.75rem]">
              {lang === "en" ? (
                <>
                  {PROFILE.headline.enPrefix}
                  <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                    {PROFILE.headline.enEmphasis}
                  </span>
                  {PROFILE.headline.enSuffix}
                </>
              ) : (
                <>
                  {PROFILE.headline.viPrefix}
                  <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                    {PROFILE.headline.viEmphasis}
                  </span>
                  {PROFILE.headline.viSuffix}
                </>
              )}
            </h2>

            <div className="mt-7 max-w-2xl space-y-4 text-[15px] leading-7 text-[var(--ink-secondary)]">
              {PROFILE.bio[lang].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Key Metrics Architectural Ledger */}
            <div className="mt-10 grid grid-cols-1 border-l border-t border-[var(--border-rule)] sm:grid-cols-2 xl:grid-cols-4">
              {KEY_METRICS.map((item) => (
                <div
                  key={item.index}
                  className="border-b border-r border-[var(--border-rule)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span>{item.label[lang]}</span>
                    <span>{item.index}</span>
                  </div>
                  <div className="mt-2.5 text-base font-semibold tracking-tight text-[var(--ink-primary)]">
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {item.sub[lang]}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 02 / EXPERIENCE */}
          <section
            id="experience"
            className="scroll-mt-12 border-b border-[var(--border-rule)] px-5 py-10 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                02 / {lang === "en" ? "Work Experience" : "Kinh nghiệm Làm việc"}
              </div>
              <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {lang === "en" ? "Production Cloud & Network Ops" : "Vận hành Cloud & Mạng"}
              </div>
            </div>

            <div className="mt-8 space-y-10">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="grid gap-5 border-t border-[var(--border-rule)] pt-7 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <div className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                      {exp.period[lang]}
                    </div>
                    <div className="mt-1 text-xs text-[var(--ink-muted)]">
                      {exp.location[lang]}
                    </div>
                    <div className="mt-3 inline-block border border-[var(--border-rule)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                      {exp.company}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                      {exp.role}{" "}
                      <span className="font-normal text-[var(--ink-muted)]">
                        — {exp.company}
                      </span>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--ink-secondary)]">
                      {exp.summary[lang]}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-[var(--ink-secondary)]"
                        >
                          <span className="mt-2.5 h-1 w-2 shrink-0 bg-[var(--ink-primary)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-rule)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 / SELECTED PROJECTS */}
          <section
            id="projects"
            className="scroll-mt-12 border-b border-[var(--border-rule)] px-5 py-10 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  03 / {lang === "en" ? "Selected Projects" : "Dự án Tiêu biểu"}
                </div>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                  {lang === "en"
                    ? "Select any project row to inspect its architecture flow and verified experimental benchmarks."
                    : "Nhấp vào từng dự án để xem sơ đồ kiến trúc và các chỉ số thực nghiệm đã kiểm chứng."}
                </p>
              </div>
              <a
                href={`${PROFILE.links.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-primary)] underline decoration-[var(--border-rule)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
              >
                <span>
                  {lang === "en" ? "All Repositories" : "Tất cả Repo GitHub"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-6 flex flex-wrap border-b border-[var(--border-rule)]">
              {filterTabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`-mb-px border-b-2 px-3.5 py-2.5 font-mono-tech text-xs transition-colors ${
                      active
                        ? "border-[var(--ink-primary)] font-semibold text-[var(--ink-primary)]"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tab.label[lang]}{" "}
                    <span className="text-[10px] opacity-70">({tab.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Editorial Project Index Rows */}
            <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group cursor-pointer py-6 transition-colors hover:bg-[var(--bg-surface)] sm:px-4 sm:-mx-4"
                >
                  <div className="grid gap-3 md:grid-cols-12 md:items-start">
                    {/* Index & Category */}
                    <div className="flex items-center justify-between md:col-span-2 md:block">
                      <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {project.index} / {project.year}
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] md:mt-1.5">
                        {project.categoryLabel[lang]}
                      </div>
                    </div>

                    {/* Title, Metric & Summary */}
                    <div className="md:col-span-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                          {project.title}
                        </h3>
                        {!project.repoUrl && (
                          <span className="inline-flex items-center gap-1 border border-[var(--border-rule)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                            <Lock className="h-2.5 w-2.5" />
                            <span>PRIVATE</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 inline-block border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                        {project.highlightMetric[lang]}
                      </div>

                      <p className="mt-2.5 text-sm leading-6 text-[var(--ink-secondary)]">
                        {project.summary[lang]}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {project.stack.slice(0, 6).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>

                    {/* Right CTA */}
                    <div className="flex items-center justify-between pt-1 md:col-span-2 md:flex-col md:items-end md:gap-2">
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)]">
                        <span>{lang === "en" ? "Specs" : "Chi tiết"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        >
                          <Github className="h-3 w-3" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 04 / TECHNICAL STACK */}
          <section
            id="stack"
            className="scroll-mt-12 border-b border-[var(--border-rule)] px-5 py-10 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                04 / {lang === "en" ? "Technical Arsenal" : "Kỹ năng & Công nghệ"}
              </div>
              <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {lang === "en"
                  ? "Cloud · Security · Observability · Applied AI"
                  : "Cloud · Bảo mật · Giám sát · AI Ứng dụng"}
              </div>
            </div>

            <div className="mt-7 divide-y divide-[var(--border-rule)] border-y border-[var(--border-rule)]">
              {SKILL_DOMAINS.map((group) => (
                <div
                  key={group.index}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline"
                >
                  <div className="flex items-baseline gap-3 md:col-span-4">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {group.index}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                      {group.domain[lang]}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 md:col-span-8">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-[var(--border-rule)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05 / CREDENTIALS & EDUCATION */}
          <section
            id="credentials"
            className="scroll-mt-12 border-b border-[var(--border-rule)] px-5 py-10 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              05 /{" "}
              {lang === "en"
                ? "Certifications & Education"
                : "Chứng chỉ & Học vấn"}
            </div>

            {/* Education Block */}
            <div className="mt-7 border border-[var(--border-rule)] bg-[var(--bg-surface)] p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {lang === "en" ? "Education" : "Đào tạo Đại học"}
                </div>
                <div className="font-mono-tech text-xs text-[var(--ink-primary)]">
                  {PROFILE.education.period[lang]}
                </div>
              </div>

              <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
                {PROFILE.education.school[lang]}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                {PROFILE.education.degree[lang]}
              </p>
              <p className="mt-3 border-t border-[var(--border-rule)] pt-3 text-xs leading-6 text-[var(--ink-muted)]">
                {PROFILE.education.note[lang]}
              </p>
            </div>

            {/* Certifications Ledger */}
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>
                  {lang === "en" ? "Certification Ledger" : "Danh sách Chứng chỉ"}
                </span>
                <span>{CERTIFICATIONS.length} ITEMS</span>
              </div>

              <div className="divide-y divide-[var(--border-rule)] border-y border-[var(--border-rule)]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.name}
                    className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-7">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {cert.name}
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                          ({cert.code})
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {cert.detail[lang]}
                      </p>
                    </div>

                    <div className="font-mono-tech text-xs text-[var(--ink-muted)] sm:col-span-2">
                      {cert.issuer}
                    </div>

                    <div className="sm:col-span-3 sm:text-right">
                      <span
                        className={`inline-block border px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] ${
                          cert.status === "earned"
                            ? "border-[var(--status-ok)] bg-[var(--status-ok-bg)] text-[var(--status-ok)]"
                            : "border-[var(--status-warn)] bg-[var(--status-warn-bg)] text-[var(--status-warn)]"
                        }`}
                      >
                        {cert.badgeText[lang]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 / CONTACT */}
          <section
            id="contact"
            className="scroll-mt-12 px-5 py-12 sm:px-8 lg:px-14 lg:py-16"
          >
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              06 / {lang === "en" ? "Contact" : "Liên hệ"}
            </div>

            <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {lang === "en" ? (
                <>
                  Open to{" "}
                  <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                    Cloud, DevOps & Network Engineering
                  </span>{" "}
                  opportunities.
                </>
              ) : (
                <>
                  Sẵn sàng trao đổi cho cơ hội{" "}
                  <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                    Cloud, DevOps & Network Engineer
                  </span>
                  .
                </>
              )}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--ink-secondary)]">
              {lang === "en"
                ? "If you are hiring for infrastructure, platform engineering, DevSecOps, or network security teams — or want to discuss a research collaboration — reach out directly."
                : "Nếu bạn đang tuyển dụng cho đội ngũ hạ tầng, Cloud/DevOps, DevSecOps hoặc bảo mật mạng — hoặc muốn trao đổi hợp tác nghiên cứu — hãy liên hệ trực tiếp với mình."}
            </p>

            {/* Hairline 2x2 Contact Grid */}
            <div className="mt-8 grid grid-cols-1 border-l border-t border-[var(--border-rule)] sm:grid-cols-2">
              <div className="flex flex-col justify-between border-b border-r border-[var(--border-rule)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-[var(--ink-primary)] underline decoration-[var(--border-rule)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
                  >
                    {copiedEmail
                      ? lang === "en"
                        ? "Copied"
                        : "Đã chép"
                      : lang === "en"
                        ? "Copy"
                        : "Sao chép"}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="mt-3 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent)]"
                >
                  {PROFILE.links.email}
                </a>
              </div>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border-b border-r border-[var(--border-rule)] bg-[var(--bg-surface)] p-5 transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-[var(--ink-primary)]">
                  in/huỳnh-minh-hiếu-9754413a9
                </div>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border-b border-r border-[var(--border-rule)] bg-[var(--bg-surface)] p-5 transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-[var(--ink-primary)]">
                  github.com/{PROFILE.handle}
                </div>
              </a>

              <a
                href={`tel:${PROFILE.links.phone}`}
                className="group flex flex-col justify-between border-b border-r border-[var(--border-rule)] bg-[var(--bg-surface)] p-5 transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    {lang === "en" ? "Phone" : "Điện thoại"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-[var(--ink-primary)]">
                  {PROFILE.links.phoneDisplay}
                </div>
              </a>
            </div>

            {/* Minimalist Colophon Footer */}
            <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--border-rule)] pt-6 font-mono-tech text-[11px] text-[var(--ink-muted)] sm:flex-row sm:items-center">
              <div>
                © 2026 {PROFILE.name} — {PROFILE.location[lang]}
              </div>
              <div>
                {lang === "en"
                  ? "Synced with GitHub · Press ⌘K for quick navigation"
                  : "Đồng bộ dữ liệu GitHub · Nhấn ⌘K để điều hướng nhanh"}
              </div>
            </footer>
          </section>
        </main>
      </div>

      {/* Overlays */}
      <ProjectDrawer
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal open={cvOpen} lang={lang} onClose={() => setCvOpen(false)} />

      <CommandPalette
        open={paletteOpen}
        lang={lang}
        dark={dark}
        onClose={() => setPaletteOpen(false)}
        onNavigate={scrollToSection}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onOpenCv={() => setCvOpen(true)}
        onCopyEmail={handleCopyEmail}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "vi" : "en"))}
        onToggleTheme={() => setDark((prev) => !prev)}
      />
    </div>
  );
}
