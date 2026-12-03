import { profile } from "./data/cv";

// Ruta al PDF del CV (respeta el "base" de Vite para GitHub Pages)
export const cvHref = `${import.meta.env.BASE_URL}${profile.cvFile}`;
