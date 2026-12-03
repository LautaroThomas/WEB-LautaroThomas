import { useEffect } from "react";
import Lenis from "lenis";

const HEADER_OFFSET = -80;
let lenis = null;

// Desplazamiento a una sección (#id) usando Lenis si está activo
export function scrollToSection(hash) {
  const target = document.querySelector(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.4 });
  else target.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
}

// Frena/reanuda el scroll de la página (por ejemplo, con la paleta abierta)
export function setScrollLocked(locked) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (lenis) locked ? lenis.stop() : lenis.start();
}

// Scroll suave en toda la página + links "#seccion" animados
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      const raf = (time) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (hash.length < 2) return;
      e.preventDefault();
      scrollToSection(hash);
    };
    document.addEventListener("click", onClick);

    // Si la página se abre con un #seccion en la URL, ir ahí cuando todo cargó
    const initialHash = window.location.hash;
    const hashTimer =
      initialHash.length > 1 ? setTimeout(() => scrollToSection(initialHash), 350) : null;

    return () => {
      clearTimeout(hashTimer);
      document.removeEventListener("click", onClick);
      if (frame) cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}
