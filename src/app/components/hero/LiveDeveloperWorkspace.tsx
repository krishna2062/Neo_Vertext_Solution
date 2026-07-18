import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type CodeFile = {
  name: string;
  language: "tsx" | "ts" | "cs";
  lines: string[];
};

type Toast = { id: string; text: string; kind: "success" | "info" };

type TerminalLine = { text: string; level: "info" | "success" };

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

function tokenClass(token: { kind: string }) {
  switch (token.kind) {
    case "kw":
      return "tok-kw";
    case "type":
      return "tok-type";
    case "func":
      return "tok-func";
    case "str":
      return "tok-str";
    case "num":
      return "tok-num";
    case "com":
      return "tok-com";
    case "op":
      return "tok-op";
    default:
      return "tok";
  }
}

// Lightweight tokenizer for a "real enough" look.
function tokenizeLine(line: string) {
  const tokens: { text: string; kind: string }[] = [];

  // comment
  const idx = line.indexOf("//");
  if (idx >= 0) {
    const before = line.slice(0, idx);
    const comment = line.slice(idx);
    tokens.push(...tokenizeLine(before));
    tokens.push({ text: comment, kind: "com" });
    return tokens;
  }

  const patterns: Array<[RegExp, string]> = [
    [/\b(import|from|export|default|return|const|let|function|interface|type|class|public|private|async|await|new|try|catch|throw|if|else|for|while|switch|case|break|continue)\b/g, "kw"],
    [/\b(React|useState|useEffect|useMemo|useRef|Axios|axios|Entity|Framework|DbContext|DbSet|IServiceCollection|ControllerBase|Authorize|HttpGet|HttpPost|Route|FromBody|FromQuery|Jwt)\b/g, "type"],
    [/\b(axios|get|post|put|patch|delete|sign|generateToken|create|config|build|useDbContext|AddDbContext|AddAuthentication|AddAuthorization|AddControllers)\b/g, "func"],
    [/"([^"\\]|\\.)*"|`([^`\\]|\\.)*`|'([^'\\]|\\.)*'/g, "str"],
    [/\b\d+(?:\.\d+)?\b/g, "num"],
    [/=>|==|!=|<=|>=|\+|\-|\*|\/|&&|\|\||=|\.|,|;|\(|\)|\[|\]|\{|\}|<|>/g, "op"],
  ];

  // Sequential scan
  let i = 0;
  while (i < line.length) {
    let matched = false;
    // whitespace
    if (/\s/.test(line[i])) {
      let j = i;
      while (j < line.length && /\s/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), kind: "ws" });
      i = j;
      continue;
    }

    for (const [re, kind] of patterns) {
      re.lastIndex = i;
      const m = re.exec(line);
      if (m && m.index === i) {
        tokens.push({ text: m[0], kind });
        i += m[0].length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      // default single char (punctuation/ident)
      tokens.push({ text: line[i], kind: "tok" });
      i++;
    }
  }
  return tokens;
}

function buildFiles(): CodeFile[] {
  return [
    {
      name: "Hero.tsx",
      language: "tsx",
      lines: [
        "import React from 'react';",
        "",
        "export function Hero() {",
        "  return (",
        "    <section className=\"hero\">",
        "      <h1 className=\"title\">Ship Fast. Build Smart.</h1>",
        "      <p className=\"sub\">Glass UI + real-time previews.</p>",
        "    </section>",
        "  );",
        "}",
      ],
    },
    {
      name: "ProjectsService.ts",
      language: "ts",
      lines: [
        "import axios from 'axios';",
        "",
        "const api = axios.create({",
        "  baseURL: '/api',",
        "  timeout: 10_000,",
        "});",
        "",
        "export type Project = { id: string; name: string; status: string };",
        "",
        "export async function getProjects(): Promise<Project[]> {",
        "  const res = await api.get('/projects');",
        "  return res.data;",
        "}",
      ],
    },
    {
      name: "AuthController.cs",
      language: "cs",
      lines: [
        "using Microsoft.AspNetCore.Authorization;",
        "using Microsoft.AspNetCore.Mvc;",
        "",
        "[ApiController]",
        "[Route(\"api/auth\")]",
        "public class AuthController : ControllerBase",
        "{",
        "  [HttpPost(\"login\")]",
        "  [AllowAnonymous]",
        "  public async Task<IActionResult> Login([FromBody] LoginRequest req)",
        "  {",
        "    // Validate user + issue JWT",
        "    var jwt = await _authService.GenerateToken(req);",
        "    return Ok(new { token = jwt });",
        "  }",
        "}",
      ],
    },
    {
      name: "ApplicationDbContext.cs",
      language: "cs",
      lines: [
        "using Microsoft.EntityFrameworkCore;",
        "",
        "public class ApplicationDbContext : DbContext",
        "{",
        "  public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)",
        "    : base(options) { }",
        "",
        "  public DbSet<Project> Projects => Set<Project>();",
        "  public DbSet<User> Users => Set<User>();",
        "  public DbSet<Order> Orders => Set<Order>();",
        "",
        "  protected override void OnModelCreating(ModelBuilder builder)",
        "  {",
        "    builder.Entity<Project>().HasKey(p => p.Id);",
        "    base.OnModelCreating(builder);",
        "  }",
        "}",
      ],
    },
    {
      name: "Dashboard.tsx",
      language: "tsx",
      lines: [
        "import React, { useEffect, useState } from 'react';",
        "import { getProjects } from './ProjectsService';",
        "",
        "export default function Dashboard() {",
        "  const [projects, setProjects] = useState([] as any[]);",
        "",
        "  useEffect(() => {",
        "    getProjects().then(setProjects);",
        "  }, []);",
        "",
        "  return (",
        "    <div className=\"grid\">",
        "      {projects.map(p => (",
        "        <div key={p.id} className=\"card\">{p.name}</div>",
        "      ))}",
        "    </div>",
        "  );",
        "}",
      ],
    },
    {
      name: "TeamService.ts",
      language: "ts",
      lines: [
        "import axios from 'axios';",
        "",
        "type TeamMember = { id: string; name: string; role: string };",
        "",
        "export async function getTeamMembers(): Promise<TeamMember[]> {",
        "  const res = await axios.get('/api/team/members', {",
        "    headers: { Authorization: `Bearer ${localStorage.getItem('jwt')}` },",
        "  });",
        "  return res.data;",
        "}",
      ],
    },
    {
      name: "ContactController.cs",
      language: "cs",
      lines: [
        "[ApiController]",
        "[Route(\"api/contact\")]",
        "public class ContactController : ControllerBase",
        "{",
        "  [HttpPost]",
        "  public async Task<IActionResult> Send([FromBody] ContactRequest req)",
        "  {",
        "    // REST endpoint -> store message, queue notification",
        "    await _mailService.SendAsync(req);",
        "    return Ok(new { ok = true });",
        "  }",
        "}",
      ],
    },
    {
      name: "API.ts",
      language: "ts",
      lines: [
        "import axios from 'axios';",
        "",
        "export const api = axios.create({",
        "  baseURL: '/api',",
        "});",
        "",
        "export function withJwt(token: string) {",
        "  return { headers: { Authorization: `Bearer ${token}` } };",
        "}",
        "",
        "export async function fetchDashboard() {",
        "  const token = localStorage.getItem('jwt') ?? '';",
        "  const res = await api.get('/dashboard', withJwt(token));",
        "  return res.data;",
        "}",
      ],
    },
  ];
}

export default function LiveDeveloperWorkspace() {
  const reduceMotion = useReducedMotion();

  const files = useMemo(() => buildFiles(), []);

  const [fileIndex, setFileIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  // kept for future improvements; current implementation scrolls via ref.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_scrollTop] = useState(0);
  const editorRef = useRef<HTMLDivElement | null>(null);

  const [terminalVisibleLines, setTerminalVisibleLines] = useState<string[]>([]);
  const [terminalCursor, setTerminalCursor] = useState(0);

  const [toasts, setToasts] = useState<Toast[]>([]);

  const activeFile = files[fileIndex];

  const activeText = useMemo(() => activeFile.lines.join("\n"), [activeFile]);

  const typingSpeed = reduceMotion ? 9999 : 18; // ms per character

  const terminalScript = useMemo(() => {
    const list: TerminalLine[] = [
      { text: "npm install", level: "info" },
      { text: "npm run dev", level: "info" },
      { text: "dotnet build", level: "info" },
      { text: "dotnet run", level: "info" },
      { text: "git add .", level: "info" },
      { text: "git commit -m \"chore: live workspace sync\"", level: "info" },
      { text: "git push", level: "info" },
      { text: "docker build -t neo-workspace .", level: "info" },
      { text: "docker compose up -d", level: "info" },
      { text: "kubectl apply -f k8s/", level: "info" },
      { text: "Build succeeded", level: "success" },
      { text: "Database connected", level: "success" },
      { text: "API running", level: "success" },
      { text: "JWT generated", level: "success" },
      { text: "Deployment successful", level: "success" },
    ];
    return list;
  }, []);

  const editorLinesShown = useMemo(() => {
    if (reduceMotion) return activeFile.lines;
    const full = activeText.slice(0, charCount);
    return full.split("\n");
  }, [activeFile.lines, activeText, charCount, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    if (!isTyping) return;

    let t: number | undefined;
    if (charCount < activeText.length) {
      t = window.setTimeout(() => setCharCount((c) => c + 1), typingSpeed);
    } else {
      // finished typing current file
      t = window.setTimeout(() => {
        setIsTyping(false);
      }, 650);
    }

    return () => {
      if (t) window.clearTimeout(t);
    };
  }, [activeText.length, charCount, isTyping, reduceMotion, typingSpeed]);

  useEffect(() => {
    if (reduceMotion) return;
    if (isTyping) return;

    const doneTimers: number[] = [];
    // Switch after a short pause and push toasts
    const toastIdBase = `${Date.now()}-${fileIndex}`;
    const fileName = activeFile.name;
    const toastTexts = [
      { text: `Generating ${fileName}...`, kind: "info" as const },
      { text: `✓ Completed ${fileName}`, kind: "success" as const },
    ];
    toastTexts.forEach((t, i) => {
      doneTimers.push(
        window.setTimeout(() => {
          setToasts((prev) => [...prev, { id: `${toastIdBase}-${i}`, text: t.text, kind: t.kind }]);
        }, 120 + i * 420)
      );
    });

    // terminal "UI refresh" triggers
    doneTimers.push(
      window.setTimeout(() => {
        setTerminalCursor((c) => Math.min(terminalScript.length, c + 2));
      }, 500)
    );

    doneTimers.push(
      window.setTimeout(() => {
        setFileIndex((idx) => (idx + 1) % files.length);
        setCharCount(0);
        setIsTyping(true);
      }, 1400)
    );

    doneTimers.push(
      window.setTimeout(() => {
        setToasts((prev) => prev.slice(-6));
      }, 2300)
    );

    return () => {
      doneTimers.forEach((x) => window.clearTimeout(x));
    };
  }, [activeFile.name, files.length, isTyping, reduceMotion, terminalScript.length, fileIndex]);

  useEffect(() => {
    const toRemove: string[] = [];
    toasts.forEach((t) => {
      // expire old toasts after ~3.2s
      const id = t.id;
      // no-op: handled below by separate interval
      void id;
    });

    // interval cleanup
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setToasts((prev) => prev.filter((t) => Date.now() - Number((t.id.split("-")[0] ?? "0") as any) < 3500));
    }, 750);
    return () => window.clearInterval(interval);
  }, [reduceMotion, toasts]);

  useEffect(() => {
    if (reduceMotion) return;
    // Auto-advance terminal lines for the "compile + deploy" feel.
    const interval = window.setInterval(() => {
      setTerminalCursor((c) => {
        if (c >= terminalScript.length) return 0;
        return c + 1;
      });
    }, 720);

    return () => window.clearInterval(interval);
  }, [reduceMotion, terminalScript.length]);

  useEffect(() => {
    if (reduceMotion) return;
    const lines = terminalScript.slice(0, clamp(terminalCursor, 0, terminalScript.length)).map((l) => l.text);
    setTerminalVisibleLines(lines);
  }, [reduceMotion, terminalCursor, terminalScript]);

  useEffect(() => {
    if (reduceMotion) return;
    const el = editorRef.current;
    if (!el) return;
    const lineCount = editorLinesShown.length;
    const approx = Math.max(0, (lineCount - 18) * 18);
    const next = clamp(approx, 0, el.scrollHeight);
    // direct set for smoother perceived animation
    el.scrollTo({ top: next, behavior: "smooth" });
  }, [editorLinesShown.length, reduceMotion]);

  const typingBlink = reduceMotion ? { opacity: 0.9 } : undefined;

  const refreshKey = `${fileIndex}-${charCount}`;

  const previewPages = useMemo(() => {
    return [
      { key: "Hero", title: "Hero", route: "#hero", accent: "#7c3aed" },
      { key: "Dashboard", title: "Dashboard", route: "#dashboard", accent: "#06b6d4" },
      { key: "Cards", title: "Cards", route: "#cards", accent: "#a855f7" },
      { key: "Charts", title: "Charts", route: "#charts", accent: "#10b981" },
      { key: "Buttons", title: "Buttons", route: "#buttons", accent: "#f59e0b" },
    ];
  }, []);

  const previewIndex = fileIndex % previewPages.length;

  const currentToastList = toasts;

  const languageTag = activeFile.language.toUpperCase();

  return (
    <div className="w-full">
      <style>{`
        .ldw-root{--violet:#7c3aed;--cyan:#06b6d4;--bg:#060614;}
        .tok{color:#d6d6f5}
        .tok-kw{color:#a78bfa}
        .tok-type{color:#67e8f9}
        .tok-func{color:#34d399}
        .tok-str{color:#fbbf24}
        .tok-num{color:#60a5fa}
        .tok-com{color:#64748b;font-style:italic}
        .tok-op{color:#c4b5fd}
        .ldw-editor-scroll::-webkit-scrollbar{height:6px;width:6px}
        .ldw-editor-scroll::-webkit-scrollbar-thumb{background:rgba(124,58,237,.35);border-radius:8px}
        .ldw-editor-scroll::-webkit-scrollbar-track{background:rgba(255,255,255,.03);border-radius:8px}
        .ldw-term{font-family:'JetBrains Mono',monospace}
      `}</style>

      <motion.div
        className="relative w-full"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Premium glass VS Code window */}
        <motion.div
          className="relative mx-auto"
          style={{
            width: "100%",
            maxWidth: 980,
          }}
          initial={{ rotateX: 8, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.12, 0.88, 0.2, 1] }}
        >
          <div
            className="rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,.03)",
              border: "1px solid rgba(255,255,255,.08)",
              boxShadow: "0 60px 140px rgba(0,0,0,.55)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
            }}
          >
            {/* top bar */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ background: "rgba(6,6,20,.35)", borderBottom: "1px solid rgba(255,255,255,.06)" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="mono text-[11px]" style={{ color: "#a1a1bf" }}>
                    live.dev.workspace
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] mono"
                    style={{ background: "rgba(124,58,237,.12)", border: "1px solid rgba(124,58,237,.3)", color: "#c4b5fd" }}
                  >
                    compiling...
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "#10b981", margin: "12px auto 0", boxShadow: "0 0 18px rgba(16,185,129,.6)" }} />
                </div>
              </div>
            </div>

            {/* Window body */}
            <div className="grid grid-cols-12 gap-0" style={{ height: 520 }}>
              {/* LEFT FILE EXPLORER */}
              <div
                className="col-span-3"
                style={{ background: "rgba(8,8,26,.5)", borderRight: "1px solid rgba(255,255,255,.06)" }}
              >
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="mono text-[11px]" style={{ color: "#a1a1bf" }}>
                    explorer
                  </span>
                  <div className="w-7 h-7 rounded-xl" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                </div>

                <div className="px-4 pb-3">
                  {[
                    "File Explorer",
                    "React",
                    "ASP.NET Core",
                    "Database",
                    "Docker",
                    "Git",
                    "Terminal",
                    "Backend",
                    "Frontend",
                  ].map((t, i) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 py-1.5"
                      style={{
                        color: "#c7c7e8",
                        opacity: 0.95,
                        fontSize: 12,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: i % 3 === 0 ? "rgba(124,58,237,.9)" : i % 3 === 1 ? "rgba(103,232,249,.85)" : "rgba(16,185,129,.85)",
                          boxShadow:
                            i % 3 === 0
                              ? "0 0 12px rgba(124,58,237,.45)"
                              : i % 3 === 1
                                ? "0 0 12px rgba(103,232,249,.35)"
                                : "0 0 12px rgba(16,185,129,.3)",
                        }}
                      />
                      <span className="truncate" style={{ color: "#a1a1bf" }}>
                        {t}
                      </span>
                    </div>
                  ))}

                  <div className="h-px my-3" style={{ background: "rgba(255,255,255,.06)" }} />

                  {/* open files */}
                  <div className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                    Open files
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {files.map((f, idx) => {
                      const active = idx === fileIndex;
                      return (
                        <motion.div
                          key={f.name}
                          initial={false}
                          animate={{
                            scale: active ? 1 : 0.99,
                          }}
                          transition={{ duration: 0.25 }}
                          className="flex items-center gap-2 py-1.5 pr-2 rounded-xl"
                          style={{
                            background: active ? "rgba(124,58,237,.15)" : "transparent",
                            borderLeft: active ? "2px solid rgba(124,58,237,.95)" : "2px solid transparent",
                            color: active ? "#c4b5fd" : "#a1a1bf",
                            cursor: "default",
                          }}
                        >
                          <div className="w-2 h-2 rounded-full" style={{ background: active ? "#7c3aed" : "rgba(255,255,255,.08)" }} />
                          <span className="mono text-[11px] truncate" style={{ maxWidth: 110 }}>
                            {f.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* CENTER EDITOR */}
              <div className="col-span-6" style={{ background: "rgba(6,6,20,.35)" }}>
                <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <div className="flex items-center gap-2">
                    <span className="mono text-[11px]" style={{ color: "#a1a1bf" }}>
                      {activeFile.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] mono" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", color: "#6b6b8a" }}>
                      {languageTag}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                      Live preview sync
                    </span>
                  </div>
                </div>

                <div
                  className="h-[calc(100%-52px)] p-4"
                  ref={editorRef}
                >
                  <div
                    className="ldw-editor-scroll rounded-2xl overflow-auto h-full"
                    style={{
                      background: "rgba(8,8,26,.45)",
                      border: "1px solid rgba(255,255,255,.06)",
                      padding: "14px 14px",
                    }}
                  >
                    <div className="flex">
                      {/* line numbers */}
                      <div className="select-none text-right pr-4" style={{ color: "rgba(124,58,237,.35)", minWidth: 26, fontFamily: "JetBrains Mono, monospace" }}>
                        {editorLinesShown.map((_, i) => (
                          <div key={i} style={{ height: 18, lineHeight: "18px" }}>
                            {i + 1}
                          </div>
                        ))}
                      </div>
                      {/* code */}
                      <div className="flex-1" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, lineHeight: "18px" }}>
                        {editorLinesShown.map((ln, i) => {
                          const isLast = i === editorLinesShown.length - 1;
                          const showCursor = isLast && !reduceMotion && isTyping;
                          const tokens = tokenizeLine(ln);
                          return (
                            <div key={i} style={{ whiteSpace: "pre" }}>
                              {tokens.map((t, j) => (
                                <span key={j} className={t.kind === "ws" ? "" : tokenClass(t as any)}>
                                  {t.text}
                                </span>
                              ))}
                              {showCursor && (
                                <motion.span
                                  aria-hidden
                                  animate={{ opacity: [0.15, 1, 0.15] }}
                                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                                  style={{ display: "inline-block", width: 10 }}
                                >
                                  ▍
                                </motion.span>
                              )}
                            </div>
                          );
                        })}
                        {reduceMotion && (
                          <div>
                            <span style={{ opacity: 0.9 }}>▋</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* compile hint + cursor */}
                <div className="px-4 pb-3">
                  <div className="flex items-center justify-between" style={{ color: "#6b6b8a" }}>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: isTyping ? "#7c3aed" : "#10b981", boxShadow: isTyping ? "0 0 16px rgba(124,58,237,.45)" : "0 0 16px rgba(16,185,129,.35)" }} />
                      <span className="mono text-[10px]">{isTyping ? "Typing" : "Switching file"}</span>
                    </div>
                    <motion.div animate={{ opacity: isTyping ? 1 : 0.8 }} className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                      cursor blink
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* RIGHT: LIVE BROWSER PREVIEW */}
              <div className="col-span-3" style={{ background: "rgba(8,8,26,.35)" }}>
                <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <div className="flex items-center justify-between">
                    <span className="mono text-[11px]" style={{ color: "#a1a1bf" }}>
                      browser preview
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] mono"
                      style={{ background: "rgba(103,232,249,.12)", border: "1px solid rgba(103,232,249,.25)", color: "#67e8f9" }}
                    >
                      refresh
                    </span>
                  </div>
                </div>

                <div className="p-4 h-[calc(100%-52px)] flex flex-col gap-3">
                  {/* browser window */}
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: "rgba(8,8,26,.55)",
                      border: "1px solid rgba(255,255,255,.06)",
                      boxShadow: "inset 0 0 0 1px rgba(124,58,237,.06)",
                      flex: 1,
                    }}
                  >
                    <div className="px-3 py-2 flex items-center justify-between" style={{ background: "rgba(255,255,255,.03)", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#7c3aed" }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#06b6d4" }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#10b981" }} />
                        <span className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                          /{previewPages[previewIndex].title.toLowerCase()}
                        </span>
                      </div>
                      <span className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                        {reduceMotion ? "live" : "live"}
                      </span>
                    </div>

                    <div className="p-3">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={refreshKey}
                          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {/* Dark UI */}
                          <div
                            className="rounded-xl overflow-hidden"
                            style={{
                              background: "linear-gradient(180deg, rgba(9,9,24,.85), rgba(6,6,20,.95))",
                              border: "1px solid rgba(255,255,255,.06)",
                            }}
                          >
                            <div className="p-3" style={{ background: "rgba(255,255,255,.02)" }}>
                              <div className="flex items-center justify-between">
                                <div className="text-[11px] mono" style={{ color: "#6b6b8a" }}>
                                  neo/ui
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#10b981" }} />
                                  <span className="text-[10px] mono" style={{ color: "#6b6b8a" }}>
                                    ready
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="p-3">
                              {/* content cards */}
                              <div className="grid gap-2">
                                <div className="rounded-lg p-3" style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)" }}>
                                  <div className="text-white font-semibold text-sm">{previewPages[previewIndex].title}</div>
                                  <div className="text-[10px] leading-relaxed" style={{ color: "#6b6b8a" }}>
                                    Glass cards · Dark theme · Real-time refresh
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                  {[1, 2, 3, 4].map((k) => {
                                    const accent = previewPages[previewIndex].accent;
                                    const bg = k % 2 === 0 ? "rgba(255,255,255,.03)" : "rgba(124,58,237,.08)";
                                    return (
                                      <div
                                        key={k}
                                        className="rounded-lg p-2.5"
                                        style={{
                                          background: bg,
                                          border: `1px solid rgba(255,255,255,${k % 2 === 0 ? 0.06 : 0.08})`,
                                        }}
                                      >
                                        <div className="text-[10px] mono" style={{ color: "#6b6b8a" }}>
                                          KPI {k}
                                        </div>
                                        <div className="text-white font-bold text-sm" style={{ color: accent }}>
                                          {40 + k * 7}%
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    className="flex-1 rounded-lg py-2 text-[11px] font-semibold"
                                    style={{ background: "linear-gradient(135deg, rgba(124,58,237,.95), rgba(79,70,229,.85))", color: "white" }}
                                  >
                                    Update UI
                                  </button>
                                  <button
                                    className="flex-1 rounded-lg py-2 text-[11px] font-semibold"
                                    style={{ background: "rgba(255,255,255,.04)", color: "#c4b5fd", border: "1px solid rgba(124,58,237,.25)" }}
                                  >
                                    Tailwind
                                  </button>
                                </div>

                                <div className="rounded-lg p-2.5" style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                                  <div className="text-[10px] mono mb-2" style={{ color: "#6b6b8a" }}>
                                    Charts
                                  </div>
                                  <div className="flex items-end gap-1.5 h-20">
                                    {[10, 18, 14, 24, 22, 28, 25, 33].map((h, i) => (
                                      <div
                                        key={i}
                                        className="w-[14px] rounded-sm"
                                        style={{
                                          height: h * 2.2,
                                          background: i % 2 === 0 ? "rgba(124,58,237,.35)" : "rgba(6,182,212,.28)",
                                          border: "1px solid rgba(255,255,255,.05)",
                                        }}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* floating toasts */}
                  <div className="relative h-28">
                    <div className="absolute inset-x-0 top-0">
                      <div className="flex flex-col gap-2">
                        <AnimatePresence>
                          {currentToastList.slice(-4).map((t) => (
                            <motion.div
                              key={t.id}
                              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                              transition={{ duration: 0.25 }}
                              className="rounded-xl px-3 py-2"
                              style={{
                                background: t.kind === "success" ? "rgba(16,185,129,.12)" : "rgba(124,58,237,.12)",
                                border: `1px solid ${t.kind === "success" ? "rgba(16,185,129,.25)" : "rgba(124,58,237,.25)"}`,
                              }}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-[10px] mono" style={{ color: t.kind === "success" ? "#86efac" : "#c4b5fd" }}>
                                  {t.text}
                                </div>
                                <div className="w-2 h-2 rounded-full" style={{ background: t.kind === "success" ? "#10b981" : "#7c3aed" }} />
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* terminal at bottom of this column (still part of workspace bottom) */}
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: "rgba(8,8,26,.55)",
                      border: "1px solid rgba(255,255,255,.06)",
                      height: 140,
                    }}
                  >
                    <div className="px-3 py-2 flex items-center justify-between" style={{ background: "rgba(255,255,255,.03)", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                      <div className="flex items-center gap-2">
                        <span className="mono text-[10px]" style={{ color: "#a1a1bf" }}>
                          terminal
                        </span>
                      </div>
                      <span className="mono text-[10px]" style={{ color: "#6b6b8a" }}>
                        auto-scroll
                      </span>
                    </div>
                    <motion.div
                      className="ldw-term px-3 py-2 overflow-auto"
                      style={{ fontSize: 11, lineHeight: "16px", height: 118 }}
                    >
                      {terminalVisibleLines.map((t, i) => {
                        const level = terminalScript[i]?.level;
                        const ok = level === "success";
                        return (
                          <div key={`${t}-${i}`} className="flex gap-2">
                            <span style={{ color: ok ? "#86efac" : "#c4b5fd" }}>{ok ? "✓" : ">"}</span>
                            <span style={{ color: ok ? "#86efac" : "#a1a1bf" }}>{t}</span>
                          </div>
                        );
                      })}
                      {!terminalVisibleLines.length && (
                        <div style={{ color: "#6b6b8a" }}>Preparing workspace...</div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mouse parallax/glow backdrop is intentionally omitted for perf; relies on CSS reflections already in glass. */}
      </motion.div>
    </div>
  );
}

