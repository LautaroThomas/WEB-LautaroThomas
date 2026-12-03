// Encabezado chico de cada sección: "01 / Sobre mí" + algo a la derecha
export default function SectionHead({ kicker, children }) {
  return (
    <div className="section-head reveal">
      <p className="mono kicker">{kicker}</p>
      {children ?? <span className="mono plus">+</span>}
    </div>
  );
}
