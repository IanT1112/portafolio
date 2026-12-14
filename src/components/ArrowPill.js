import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

// Botón recto con flecha: sobrio, sin esquinas redondas.
const TONOS = {
  solid: "bg-fg text-bg hover:bg-fg/85",
  outline: "border border-fg/25 text-fg hover:border-fg",
  // Sobre el naranja del hero
  ink: "bg-accent-fg text-bg hover:bg-accent-fg/85",
  inkOutline: "border border-accent-fg/35 text-accent-fg hover:border-accent-fg",
};

export default function ArrowPill({ href, children, tono = "solid", className = "", ...rest }) {
  const clase = `arrow-pill pressable inline-flex h-11 items-center gap-3 px-5 text-sm font-medium ${TONOS[tono]} ${className}`;
  const contenido = (
    <>
      {children}
      <LuArrowRight aria-hidden="true" className="arrow-dot h-4 w-4" />
    </>
  );

  if (href.startsWith("http") || href.endsWith(".pdf")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={clase} {...rest}>
        {contenido}
        <span className="sr-only">(abre en otra pestaña)</span>
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("/#")) {
    return (
      <a href={href} className={clase} {...rest}>
        {contenido}
      </a>
    );
  }
  return (
    <Link href={href} className={clase} {...rest}>
      {contenido}
    </Link>
  );
}
