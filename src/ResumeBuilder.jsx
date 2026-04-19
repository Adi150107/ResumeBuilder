import { useState, useCallback, useRef } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const TEMPLATES = [
  { id: "modern",    name: "Modern",    desc: "Clean split layout" },
  { id: "classic",   name: "Classic",   desc: "Traditional single column" },
  { id: "executive", name: "Executive", desc: "Bold header, minimal body" },
  { id: "creative",  name: "Creative",  desc: "Sidebar accent design" },
];

const THEMES = [
  { name: "Slate",  accent: "#334155", header: "#1e293b", tag: "#e2e8f0", tagTxt: "#334155" },
  { name: "Indigo", accent: "#4338ca", header: "#312e81", tag: "#e0e7ff", tagTxt: "#3730a3" },
  { name: "Teal",   accent: "#0f766e", header: "#134e4a", tag: "#ccfbf1", tagTxt: "#0f766e" },
  { name: "Rose",   accent: "#be185d", header: "#881337", tag: "#fce7f3", tagTxt: "#be185d" },
  { name: "Amber",  accent: "#b45309", header: "#78350f", tag: "#fef3c7", tagTxt: "#b45309" },
];

const THEME_COLORS = ["#334155", "#4338ca", "#0f766e", "#be185d", "#b45309"];

const INITIAL_SECTIONS = [
  { id: "summary",        name: "Summary",        on: true  },
  { id: "experience",     name: "Experience",     on: true  },
  { id: "education",      name: "Education",      on: true  },
  { id: "skills",         name: "Skills",         on: true  },
  { id: "projects",       name: "Projects",       on: false },
  { id: "certifications", name: "Certifications", on: false },
];

// ─── Resume Preview ───────────────────────────────────────────────────────────

function ResumePreview({ theme, template, sections, name, jobTitle, email, location }) {
  const t = THEMES[theme];
  const active = sections.filter((s) => s.on).map((s) => s.id);

  const tplStyles = {
    modern:    { headerBg: t.header, headerColor: "#fff",     divider: t.accent },
    classic:   { headerBg: "#f8fafc", headerColor: t.header,  divider: "#e2e8f0" },
    executive: { headerBg: "#fff",    headerColor: t.header,  divider: t.accent  },
    creative:  { headerBg: t.header,  headerColor: "#fff",    divider: t.accent  },
  };
  const s = tplStyles[template] || tplStyles.modern;

  const sections_content = {
    summary: (
      <ResumeSection key="summary" title="Summary" accent={t.accent}>
        <p style={styles.entryDesc}>
          Versatile designer with 7+ years crafting intuitive digital products. Experienced in
          end-to-end product design, design systems, and cross-functional collaboration at
          high-growth startups.
        </p>
      </ResumeSection>
    ),
    experience: (
      <ResumeSection key="experience" title="Experience" accent={t.accent}>
        <Entry title="Lead Product Designer" sub="Figma Inc. · 2021–Present"
          desc="Led design for 3 major product launches, reducing onboarding drop-off by 34%. Managed a team of 4 designers." />
        <Entry title="Product Designer" sub="Notion · 2018–2021"
          desc="Owned the mobile design system and redesigned the core editor experience." />
      </ResumeSection>
    ),
    education: (
      <ResumeSection key="education" title="Education" accent={t.accent}>
        <Entry title="B.S. Human-Computer Interaction" sub="Carnegie Mellon University · 2018" />
      </ResumeSection>
    ),
    skills: (
      <ResumeSection key="skills" title="Skills" accent={t.accent}>
        <div style={styles.skillTags}>
          {["Figma", "Prototyping", "Design Systems", "User Research", "Framer", "Accessibility"].map(
            (sk) => (
              <span key={sk} style={{ ...styles.skillTag, background: t.tag, color: t.tagTxt }}>
                {sk}
              </span>
            )
          )}
        </div>
      </ResumeSection>
    ),
    projects: (
      <ResumeSection key="projects" title="Projects" accent={t.accent}>
        <Entry title="Open-source Design System" sub="github.com/alexm/ds-core · 2023"
          desc="800+ stars. Tokens, components, and documentation for cross-platform teams." />
      </ResumeSection>
    ),
    certifications: (
      <ResumeSection key="certifications" title="Certifications" accent={t.accent}>
        <Entry title="Google UX Design Certificate" sub="Coursera · 2022" />
      </ResumeSection>
    ),
  };

  return (
    <div style={styles.resumeCard}>
      {/* Header */}
      <div style={{ ...styles.resumeHeader, background: s.headerBg, color: s.headerColor }}>
        <div style={{ ...styles.resumeName, color: s.headerColor }}>{name || "Your Name"}</div>
        <div style={{ ...styles.resumeJobTitle, color: s.headerColor }}>{jobTitle || "Your Title"}</div>
        <div style={{ ...styles.resumeContact, color: s.headerColor }}>
          {email || "email@example.com"} · {location || "City, State"} · linkedin.com/in/alexm
        </div>
      </div>
      {/* Accent divider */}
      <div style={{ height: 3, background: s.divider }} />
      {/* Body */}
      <div style={styles.resumeBody}>
        {active.map((id) => sections_content[id]).filter(Boolean)}
      </div>
    </div>
  );
}

function ResumeSection({ title, accent, children }) {
  return (
    <div style={styles.resumeSection}>
      <div style={{ ...styles.secTitle, color: accent, borderBottomColor: accent + "40" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function Entry({ title, sub, desc }) {
  return (
    <div style={styles.entry}>
      <div style={styles.entryTitle}>{title}</div>
      {sub  && <div style={styles.entrySub}>{sub}</div>}
      {desc && <p style={styles.entryDesc}>{desc}</p>}
    </div>
  );
}

// ─── Section Block (Drag & Drop) ──────────────────────────────────────────────

function SectionBlock({ section, index, onToggle, onDragStart, onDragOver, onDrop, onDragEnd, isDragOver }) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(index); }}
      onDrop={() => onDrop(index)}
      onDragEnd={onDragEnd}
      style={{
        ...styles.sectionBlock,
        ...(isDragOver ? styles.sectionBlockOver : {}),
      }}
    >
      <span style={styles.dragHandle}>⠿</span>
      <span style={styles.sectionName}>{section.name}</span>
      <div
        onClick={() => onToggle(index)}
        style={{
          ...styles.toggle,
          background: section.on ? "#0f766e" : "#e2e8f0",
        }}
      >
        <div style={{ ...styles.toggleKnob, left: section.on ? 14 : 2 }} />
      </div>
    </div>
  );
}

// ─── Export Menu ──────────────────────────────────────────────────────────────

function ExportMenu({ onExport }) {
  const [open, setOpen] = useState(false);
  const opts = ["PDF", "DOCX", "Plain text", "Share link"];

  return (
    <div style={styles.exportWrap}>
      <button style={styles.exportBtn} onClick={() => setOpen((o) => !o)}>
        Export ↓
      </button>
      {open && (
        <div style={styles.exportMenu}>
          {opts.map((o) => (
            <div
              key={o}
              style={styles.exportOpt}
              onMouseEnter={(e) => (e.target.style.background = "#f1f5f9")}
              onMouseLeave={(e) => (e.target.style.background = "transparent")}
              onClick={() => { setOpen(false); onExport(o); }}
            >
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function ResumeBuilder() {
  const [template, setTemplate] = useState("modern");
  const [theme, setTheme]       = useState(0);
  const [sections, setSections] = useState(INITIAL_SECTIONS);
  const [view, setView]         = useState("edit");
  const [name, setName]         = useState("Alex Morgan");
  const [jobTitle, setJobTitle] = useState("Senior Product Designer");
  const [email, setEmail]       = useState("alex@email.com");
  const [location, setLocation] = useState("San Francisco, CA");
  const [exportMsg, setExportMsg] = useState("");

  const dragIdx = useRef(null);
  const [dragOver, setDragOver] = useState(-1);

  const toggleSection = useCallback((i) => {
    setSections((prev) => prev.map((s, idx) => idx === i ? { ...s, on: !s.on } : s));
  }, []);

  const onDragStart = useCallback((i) => { dragIdx.current = i; }, []);
  const onDragOver  = useCallback((i) => setDragOver(i), []);
  const onDrop      = useCallback((i) => {
    if (dragIdx.current === null || dragIdx.current === i) return;
    setSections((prev) => {
      const arr = [...prev];
      const [item] = arr.splice(dragIdx.current, 1);
      arr.splice(i, 0, item);
      return arr;
    });
    dragIdx.current = null;
    setDragOver(-1);
  }, []);
  const onDragEnd = useCallback(() => { dragIdx.current = null; setDragOver(-1); }, []);

  const handleExport = (fmt) => {
    setExportMsg(`Exporting as ${fmt}…`);
    setTimeout(() => setExportMsg(""), 2500);
  };

  return (
    <div style={styles.root}>
      {/* ── Sidebar ── */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <span style={styles.sidebarLabel}>Templates</span>
        </div>
        <div style={styles.tplList}>
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              onClick={() => setTemplate(t.id)}
              style={{
                ...styles.tplItem,
                ...(template === t.id ? styles.tplItemActive : {}),
              }}
            >
              <div style={{ ...styles.tplName, ...(template === t.id ? styles.tplNameActive : {}) }}>
                {t.name}
              </div>
              <div style={styles.tplDesc}>{t.desc}</div>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={styles.main}>
        {/* Toolbar */}
        <div style={styles.toolbar}>
          <span style={styles.tbLabel}>Theme:</span>
          <div style={styles.themeRow}>
            {THEME_COLORS.map((c, i) => (
              <div
                key={i}
                onClick={() => setTheme(i)}
                title={THEMES[i].name}
                style={{
                  ...styles.themeDot,
                  background: c,
                  border: theme === i ? "2.5px solid #1e293b" : "2px solid transparent",
                }}
              />
            ))}
          </div>
          <div style={styles.sep} />
          <button style={{ ...styles.tbBtn, ...(view === "edit"    ? styles.tbBtnActive : {}) }} onClick={() => setView("edit")}>Edit</button>
          <button style={{ ...styles.tbBtn, ...(view === "preview" ? styles.tbBtnActive : {}) }} onClick={() => setView("preview")}>Preview</button>
          {exportMsg && <span style={styles.exportMsg}>{exportMsg}</span>}
          <ExportMenu onExport={handleExport} />
        </div>

        {/* Content */}
        <div style={styles.content}>
          {/* Editor panel */}
          {view === "edit" && (
            <div style={styles.editorPanel}>
              <p style={styles.editorHint}>Sections — drag to reorder</p>
              {sections.map((sec, i) => (
                <SectionBlock
                  key={sec.id}
                  section={sec}
                  index={i}
                  onToggle={toggleSection}
                  onDragStart={onDragStart}
                  onDragOver={onDragOver}
                  onDrop={onDrop}
                  onDragEnd={onDragEnd}
                  isDragOver={dragOver === i}
                />
              ))}
              <div style={styles.divider} />
              {[
                { label: "Full name",  val: name,     set: setName     },
                { label: "Job title",  val: jobTitle,  set: setJobTitle },
                { label: "Email",      val: email,     set: setEmail    },
                { label: "Location",   val: location,  set: setLocation },
              ].map(({ label, val, set }) => (
                <div key={label} style={styles.fieldGroup}>
                  <label style={styles.fieldLabel}>{label}</label>
                  <input
                    style={styles.fieldInput}
                    value={val}
                    onChange={(e) => set(e.target.value)}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Preview */}
          <div style={styles.previewPanel}>
            <ResumePreview
              theme={theme}
              template={template}
              sections={sections}
              name={name}
              jobTitle={jobTitle}
              email={email}
              location={location}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = {
  root: {
    display: "flex",
    height: "100vh",
    fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
    background: "#f1f5f9",
    overflow: "hidden",
  },
  sidebar: {
    width: 200,
    background: "#fff",
    borderRight: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },
  sidebarHeader: {
    padding: "14px 16px",
    borderBottom: "1px solid #e2e8f0",
  },
  sidebarLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#94a3b8",
    letterSpacing: ".07em",
    textTransform: "uppercase",
  },
  tplList: { padding: 10, overflowY: "auto", flex: 1 },
  tplItem: {
    padding: "9px 10px",
    borderRadius: 8,
    cursor: "pointer",
    marginBottom: 4,
    border: "1px solid transparent",
    transition: "all .15s",
  },
  tplItemActive: {
    background: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  tplName: { fontSize: 13, fontWeight: 600, color: "#1e293b" },
  tplNameActive: { color: "#1d4ed8" },
  tplDesc: { fontSize: 11, color: "#94a3b8", marginTop: 2 },

  main: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 },
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 16px",
    borderBottom: "1px solid #e2e8f0",
    background: "#fff",
    flexWrap: "wrap",
  },
  tbLabel: { fontSize: 12, color: "#64748b" },
  themeRow: { display: "flex", gap: 6, alignItems: "center" },
  themeDot: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    cursor: "pointer",
    transition: "all .12s",
    flexShrink: 0,
  },
  sep: { width: 1, height: 20, background: "#e2e8f0", flexShrink: 0 },
  tbBtn: {
    fontSize: 12,
    padding: "5px 12px",
    borderRadius: 6,
    border: "1px solid #e2e8f0",
    background: "#fff",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 500,
  },
  tbBtnActive: {
    background: "#eff6ff",
    borderColor: "#bfdbfe",
    color: "#1d4ed8",
  },
  exportMsg: { fontSize: 12, color: "#0f766e", marginLeft: "auto" },

  content: { flex: 1, display: "flex", overflow: "hidden" },

  editorPanel: {
    width: 230,
    borderRight: "1px solid #e2e8f0",
    overflowY: "auto",
    padding: 14,
    flexShrink: 0,
    background: "#fff",
  },
  editorHint: { fontSize: 11, color: "#94a3b8", marginBottom: 10, fontWeight: 500 },
  sectionBlock: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 7,
    padding: "8px 10px",
    marginBottom: 5,
    cursor: "grab",
    display: "flex",
    alignItems: "center",
    gap: 8,
    userSelect: "none",
    transition: "all .15s",
  },
  sectionBlockOver: { borderColor: "#818cf8", background: "#eef2ff" },
  dragHandle: { color: "#94a3b8", fontSize: 13 },
  sectionName: { flex: 1, fontSize: 12, fontWeight: 500, color: "#1e293b" },
  toggle: {
    width: 28,
    height: 16,
    borderRadius: 8,
    cursor: "pointer",
    transition: "background .2s",
    position: "relative",
    flexShrink: 0,
  },
  toggleKnob: {
    position: "absolute",
    top: 2,
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "#fff",
    transition: "left .2s",
  },
  divider: { height: 1, background: "#e2e8f0", margin: "14px 0" },
  fieldGroup: { marginBottom: 12 },
  fieldLabel: { display: "block", fontSize: 11, color: "#64748b", marginBottom: 4, fontWeight: 500 },
  fieldInput: {
    width: "100%",
    padding: "6px 8px",
    borderRadius: 6,
    border: "1px solid #e2e8f0",
    background: "#f8fafc",
    color: "#1e293b",
    fontSize: 12,
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
  },

  previewPanel: {
    flex: 1,
    overflowY: "auto",
    padding: 24,
    display: "flex",
    justifyContent: "center",
    background: "#f1f5f9",
  },

  // Resume card
  resumeCard: {
    width: 520,
    minHeight: 680,
    background: "#fff",
    borderRadius: 10,
    border: "1px solid #e2e8f0",
    overflow: "hidden",
    flexShrink: 0,
  },
  resumeHeader: { padding: "28px 28px 20px" },
  resumeName: { fontSize: 24, fontWeight: 700, letterSpacing: "-.01em" },
  resumeJobTitle: { fontSize: 13, marginTop: 3, opacity: .75 },
  resumeContact: {
    fontSize: 11,
    marginTop: 8,
    opacity: .65,
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
  },
  resumeBody: { padding: "18px 28px" },
  resumeSection: { marginBottom: 18 },
  secTitle: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: ".1em",
    textTransform: "uppercase",
    marginBottom: 8,
    paddingBottom: 4,
    borderBottom: "1px solid",
  },
  entry: { marginBottom: 10 },
  entryTitle: { fontSize: 13, fontWeight: 600, color: "#1e293b" },
  entrySub: { fontSize: 11, color: "#64748b", marginTop: 1 },
  entryDesc: { fontSize: 11, color: "#475569", marginTop: 4, lineHeight: 1.55 },
  skillTags: { display: "flex", flexWrap: "wrap", gap: 5 },
  skillTag: {
    fontSize: 10,
    padding: "3px 8px",
    borderRadius: 4,
    fontWeight: 600,
  },

  // Export
  exportWrap: { position: "relative", marginLeft: "auto" },
  exportBtn: {
    fontSize: 12,
    padding: "6px 14px",
    borderRadius: 6,
    border: "1px solid #e2e8f0",
    background: "#fff",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 500,
    fontFamily: "inherit",
  },
  exportMenu: {
    position: "absolute",
    top: 36,
    right: 0,
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    zIndex: 10,
    minWidth: 140,
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0,0,0,.08)",
  },
  exportOpt: {
    padding: "9px 14px",
    fontSize: 13,
    cursor: "pointer",
    color: "#1e293b",
    transition: "background .1s",
  },
};
