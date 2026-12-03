import { profile } from "../data/cv";

export default function Footer() {
  return (
    <footer className="footer container">
      <div className="footer-row">
        <a href="#inicio" className="logo">
          lt<span className="logo-cursor">_</span>
        </a>
        <p className="muted-text">Lautaro Thomas · DEV — Backend con foco en lo que funciona.</p>
        <a href={profile.github} className="mono link-sm" target="_blank" rel="noopener noreferrer">
          Seguime en GitHub ↗
        </a>
      </div>
      <div className="footer-row small mono">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
