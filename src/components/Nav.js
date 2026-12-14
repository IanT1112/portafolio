import { LuGlobe } from "react-icons/lu";
import ArrowPill from "./ArrowPill";

const enlaces = [
  ["Inicio", "/#"],
  ["Sobre mí", "/#sobre-mi"],
  ["Rubros", "/#rubros"],
  ["Proyectos", "/#proyectos"],
  ["Stack", "/#stack"],
];

const SITIO = { href: "https://www.ianconia.xyz", nombre: "ianconia.xyz" };

// Tres columnas (1fr · auto · 1fr): los enlaces quedan al centro exacto,
// el sitio a la izquierda y contacto a la derecha. Fondo crema oscuro,
// del tono de la pared de la foto principal, con toques de naranja suave.
export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-accent/50 bg-[#e2d9c6]/95 backdrop-blur-xl">
      <nav
        aria-label="Principal"
        className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:px-10"
      >
        <a
          href={SITIO.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 justify-self-start text-sm font-medium"
        >
          <LuGlobe
            aria-hidden="true"
            className="h-5 w-5 text-strong transition-transform duration-500 group-hover:rotate-180"
          />
          <span className="hidden lg:inline">{SITIO.nombre}</span>
          <span className="sr-only lg:hidden">{SITIO.nombre}</span>
          <span className="sr-only">(abre en otra pestaña)</span>
        </a>

        <ul className="flex items-center gap-5 whitespace-nowrap text-sm text-fg/70 md:gap-9">
          {enlaces.map(([label, href]) => (
            <li
              key={href}
              className={href === "/#proyectos" || href === "/#" ? undefined : "hidden md:block"}
            >
              <a
                href={href}
                className="border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-accent hover:text-fg"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <ArrowPill href="/#contacto" className="h-10 justify-self-end">
          Contacto
        </ArrowPill>
      </nav>
    </header>
  );
}
