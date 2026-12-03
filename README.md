# Lautaro Thomas · DEV

Sitio personal: CV y portfolio de Lautaro Thomas Gómez, Backend Developer (.NET / Java).
Hecho con **React + Vite**.

## Correr en local

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173 con recarga automática
```

Otros comandos:

- `npm run build` → genera la versión final en `dist/`
- `npm run preview` → sirve `dist/` para revisarla antes de publicar

## Estructura

```
index.html                    Punto de entrada (fuentes, meta tags)
public/cv-lautaro-thomas.pdf  CV descargable
src/
  data/cv.js                  TODO el contenido (experiencia, proyectos, aptitudes…)
  components/                 Navbar, Hero, NetworkSphere, About, Experience,
                              Projects, Skills, Contact, Footer
  hooks/                      useReveal (animaciones) y useActiveSection (menú)
  styles/styles.css           Estilos (colores y tipografías en :root)
.github/workflows/deploy.yml  Publicación automática en GitHub Pages
```

## Actualizar contenido

- **Experiencia, proyectos, aptitudes, educación:** editar `src/data/cv.js`.
- **Colores:** variables al principio de `src/styles/styles.css`.
- **CV:** reemplazar `public/cv-lautaro-thomas.pdf` con el mismo nombre.

## Publicar en GitHub Pages

1. Una sola vez: en GitHub → **Settings → Pages → Source: GitHub Actions**.
2. Cada push a `main` compila y publica solo.
3. Queda en `https://lautarothomas.github.io/WEB-LautaroThomas/`.
