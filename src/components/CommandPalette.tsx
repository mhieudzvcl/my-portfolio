import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Globe,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import {
  NAV_SECTIONS,
  PROJECTS,
  type Lang,
  type ProjectItem,
} from "../data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  dark: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenCv: () => void;
  onCopyEmail: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  lang,
  dark,
  onClose,
  onNavigate,
  onSelectProject,
  onOpenCv,
  onCopyEmail,
  onToggleLang,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = useMemo(() => {
    const base = [
      ...NAV_SECTIONS.map((sec) => ({
        id: `nav-${sec.id}`,
        group: lang === "en" ? "Sections" : "Mục trang",
        label: `${sec.index} — ${sec.label[lang]}`,
        keywords: `${sec.id} ${sec.label.en} ${sec.label.vi}`.toLowerCase(),
        icon: ArrowRight,
        run: () => {
          onNavigate(sec.id);
          setQuery("");
          onClose();
        },
      })),
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        group: lang === "en" ? "Projects" : "Dự án",
        label: `${proj.index} — ${proj.title}`,
        keywords: `${proj.title} ${proj.stack.join(" ")} ${proj.summary.en} ${proj.summary.vi}`.toLowerCase(),
        icon: FolderGit2,
        run: () => {
          onSelectProject(proj);
          setQuery("");
          onClose();
        },
      })),
      {
        id: "open-cv",
        group: lang === "en" ? "Actions" : "Thao tác",
        label: lang === "en" ? "Open Printable CV / Resume" : "Mở CV & In PDF",
        keywords: "cv resume pdf print",
        icon: FileText,
        run: () => {
          onOpenCv();
          onClose();
        },
      },
      {
        id: "copy-email",
        group: lang === "en" ? "Actions" : "Thao tác",
        label:
          lang === "en"
            ? "Copy Email (minhhieu31005@gmail.com)"
            : "Sao chép Email (minhhieu31005@gmail.com)",
        keywords: "email contact copy mail",
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "toggle-lang",
        group: lang === "en" ? "Preferences" : "Tùy chọn",
        label:
          lang === "en"
            ? "Switch Language to Vietnamese (VI)"
            : "Chuyển ngôn ngữ sang Tiếng Anh (EN)",
        keywords: "language english vietnamese vi en",
        icon: Globe,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: "toggle-theme",
        group: lang === "en" ? "Preferences" : "Tùy chọn",
        label: dark
          ? lang === "en"
            ? "Switch to Light Paper Theme"
            : "Chuyển sang giao diện Sáng"
          : lang === "en"
            ? "Switch to Dark Graphite Theme"
            : "Chuyển sang giao diện Tối",
        keywords: "theme dark light mode",
        icon: dark ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.keywords.includes(q),
    );
  }, [
    query,
    lang,
    dark,
    onNavigate,
    onSelectProject,
    onOpenCv,
    onCopyEmail,
    onToggleLang,
    onToggleTheme,
    onClose,
  ]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl border border-[var(--border-rule)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-rule)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--ink-muted)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "en"
                ? "Jump to section, project, CV, or action..."
                : "Tìm mục trang, dự án, CV hoặc thao tác..."
            }
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]"
          />
          <kbd className="border border-[var(--border-rule)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border-rule)]">
          {actions.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono-tech text-xs text-[var(--ink-muted)]">
              {lang === "en" ? "No matching commands." : "Không tìm thấy kết quả."}
            </div>
          ) : (
            actions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.run}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                    <span className="text-[var(--ink-primary)]">
                      {action.label}
                    </span>
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    {action.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
