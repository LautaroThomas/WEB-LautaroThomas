import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/cv";
import { cvHref } from "../utils";
import { scrollToSection, setScrollLocked } from "../hooks/useSmoothScroll";

// Evento global para abrir la paleta desde cualquier botón
export const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"));

function buildCommands(notify) {
  const go = (hash) => () => scrollToSection(hash);
  return [
    { group: "Navegar", label: "Inicio", hint: "#inicio", run: go("#inicio") },
    { group: "Navegar", label: "Sobre mí", hint: "#sobre-mi", run: go("#sobre-mi") },
    { group: "Navegar", label: "Experiencia", hint: "#experiencia", run: go("#experiencia") },
    { group: "Navegar", label: "Proyectos", hint: "#proyectos", run: go("#proyectos") },
    { group: "Navegar", label: "Aptitudes y educación", hint: "#aptitudes", run: go("#aptitudes") },
    { group: "Navegar", label: "Contacto", hint: "#contacto", run: go("#contacto") },
    {
      group: "Acciones",
      label: "Copiar email",
      hint: profile.email,
      run: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          notify("Email copiado ✓");
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      },
    },
    {
      group: "Acciones",
      label: "Descargar CV (PDF)",
      hint: "cv-lautaro-thomas.pdf",
      run: () => {
        const a = document.createElement("a");
        a.href = cvHref;
        a.download = profile.cvFile;
        a.click();
      },
    },
    { group: "Enlaces", label: "Abrir LinkedIn", hint: "linkedin.com", run: () => window.open(profile.linkedin, "_blank", "noopener") },
    { group: "Enlaces", label: "Abrir GitHub", hint: "github.com", run: () => window.open(profile.github, "_blank", "noopener") },
  ];
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1800);
  };

  const commands = useMemo(() => buildCommands(notify), []);
  const filtered = commands.filter((c) =>
    `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Atajos: Ctrl/Cmd+K abre/cierra, Esc cierra
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    setScrollLocked(open);
    if (open) {
      setQuery("");
      setIndex(0);
    }
    return () => setScrollLocked(false);
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const runCommand = (cmd) => {
    setOpen(false);
    setTimeout(cmd.run, 120);
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[index]) {
      runCommand(filtered[index]);
    }
  };

  let lastGroup = null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="cmdk-backdrop"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="cmdk"
              role="dialog"
              aria-modal="true"
              aria-label="Paleta de comandos"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cmdk-search">
                <span className="mono cmdk-prompt">&gt;</span>
                <input
                  ref={inputRef}
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="Buscá una sección o acción…"
                  aria-label="Buscar comando"
                />
                <kbd className="mono">Esc</kbd>
              </div>

              <ul className="cmdk-list" role="listbox">
                {filtered.length === 0 && <li className="cmdk-empty">Sin resultados.</li>}
                {filtered.map((cmd, i) => {
                  const showGroup = cmd.group !== lastGroup;
                  lastGroup = cmd.group;
                  return (
                    <li key={cmd.label}>
                      {showGroup && <p className="mono cmdk-group">{cmd.group}</p>}
                      <button
                        type="button"
                        role="option"
                        aria-selected={i === index}
                        className={`cmdk-item${i === index ? " is-selected" : ""}`}
                        onMouseEnter={() => setIndex(i)}
                        onClick={() => runCommand(cmd)}
                      >
                        <span>{cmd.label}</span>
                        <span className="mono cmdk-hint">{cmd.hint}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="cmdk-foot mono">
                <span><kbd>↑</kbd><kbd>↓</kbd> navegar</span>
                <span><kbd>Enter</kbd> abrir</span>
                <span><kbd>Ctrl</kbd><kbd>K</kbd> cerrar</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast mono"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
