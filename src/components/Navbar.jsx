import { profile } from "../data/cv";
import { useActiveSection } from "../hooks/useActiveSection";
import { openCommandPalette } from "./CommandPalette";

const ICONS = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  work: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </>
  ),
  code: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
  star: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.5 9.2l5.9-.9z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
};

const LINKS = [
  { id: "inicio", label: "Inicio", icon: "home" },
  { id: "sobre-mi", label: "Sobre mí", icon: "user" },
  { id: "experiencia", label: "Experiencia", icon: "work" },
  { id: "proyectos", label: "Proyectos", icon: "code" },
  { id: "aptitudes", label: "Aptitudes", icon: "star" },
  { id: "contacto", label: "Contacto", icon: "mail" },
];
const IDS = LINKS.map((l) => l.id);

export default function Navbar() {
  const { active, scrolled } = useActiveSection(IDS);

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
      <a href="#inicio" className="logo" aria-label="Inicio">
        lt<span className="logo-cursor">_</span>
      </a>

      <nav className="pill-nav" aria-label="Secciones">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={active === link.id ? "is-active" : undefined}
            aria-label={link.label}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[link.icon]}</svg>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>

      <div className="topbar-right">
        <a href="#contacto" className="status">
          <span className="status-dot" /> {profile.status}
        </a>
        <button type="button" className="cmdk-trigger mono" onClick={openCommandPalette} aria-label="Abrir paleta de comandos">
          <kbd>Ctrl</kbd>
          <kbd>K</kbd>
        </button>
      </div>
    </header>
  );
}
