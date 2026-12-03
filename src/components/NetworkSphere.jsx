import { useEffect, useRef } from "react";

const ACCENT = "62, 224, 160";
const N = 64; // cantidad de nodos
const LINKS = 3; // conexiones por nodo

// Puntos repartidos en una esfera (espiral de Fibonacci) + aristas a los vecinos más cercanos
function buildSphere() {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r, pulse: Math.random() * Math.PI * 2 });
  }

  const edges = new Set();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, LINKS)
      .forEach((o) => edges.add(i < o.j ? `${i}-${o.j}` : `${o.j}-${i}`));
  });

  return { pts, edges: [...edges].map((e) => e.split("-").map(Number)) };
}

export default function NetworkSphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { pts, edges } = buildSphere();

    let w, h, radius, cx, cy, frame;
    let rotY = 0;
    const rotX = -0.25;
    let tiltX = 0, tiltY = 0, targetTiltX = 0, targetTiltY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(w * 0.36, h * 0.42);
      cx = w / 2;
      cy = h * 0.42;
    };

    const project = (p) => {
      const ay = rotY + tiltY;
      const x = p.x * Math.cos(ay) - p.z * Math.sin(ay);
      let z = p.x * Math.sin(ay) + p.z * Math.cos(ay);
      const ax = rotX + tiltX;
      const y = p.y * Math.cos(ax) - z * Math.sin(ax);
      z = p.y * Math.sin(ax) + z * Math.cos(ax);
      const persp = 1 / (1.9 - z * 0.6);
      const r = radius * persp * 1.3 * introScale;
      return { x: cx + x * r, y: cy + y * r, z };
    };

    // Entrada: la esfera se "arma" creciendo y apareciendo en ~1.8 s
    let start = null;
    let introScale = 1;

    const draw = (time) => {
      if (start === null) start = time;
      const t = reduceMotion ? 1 : Math.min(1, (time - start) / 1800);
      const eased = 1 - Math.pow(1 - t, 3);
      introScale = 0.55 + 0.45 * eased;
      ctx.globalAlpha = eased;
      ctx.clearRect(0, 0, w, h);
      tiltX += (targetTiltX - tiltX) * 0.05;
      tiltY += (targetTiltY - tiltY) * 0.05;

      const proj = pts.map(project);

      ctx.lineWidth = 1.4;
      for (const [a, b] of edges) {
        const p = proj[a], q = proj[b];
        const depth = ((p.z + q.z) / 2 + 1) / 2;
        ctx.strokeStyle = `rgba(${ACCENT}, ${0.05 + depth * 0.28})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      proj
        .map((p, i) => ({ ...p, i }))
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const depth = (p.z + 1) / 2;
          const pulse = reduceMotion ? 0 : Math.sin(time / 900 + pts[p.i].pulse) * 0.6;
          const size = 2.5 + depth * 7 + pulse;
          ctx.fillStyle = `rgba(${ACCENT}, ${0.12 + depth * 0.5})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fill();
          if (depth > 0.7) {
            ctx.fillStyle = `rgba(220, 255, 240, ${(depth - 0.7) * 0.9})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
        });

      if (!reduceMotion) rotY += 0.0016;
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      targetTiltY = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetTiltX = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas id="network" ref={canvasRef} aria-hidden="true" />;
}
