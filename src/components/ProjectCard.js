import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import RubroIcon from "./RubroIcon";
import { rubroPorId } from "@/data/proyectos";

export default function ProjectCard({ proyecto, destacado = false }) {
  const rubro = rubroPorId[proyecto.rubro];

  return (
    <article className="project-card glass flex h-full flex-col rounded-[1.75rem] p-2.5">
      {/* La imagen es un atajo visual al mismo destino que el título */}
      <Link
        href={proyecto.detalle}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/11] overflow-hidden rounded-[1.25rem] bg-white/50"
      >
        <Image
          src={proyecto.imagen}
          alt={proyecto.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
          className="project-img object-cover object-top"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-md transition-colors duration-200 ${
            destacado ? "bg-accent text-accent-fg" : "bg-fg/75 text-bg"
          }`}
        >
          <RubroIcon icono={rubro.icono} className="h-3.5 w-3.5" />
          {rubro.nombre}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-fg/75 px-2 py-1 font-mono text-[11px] text-bg backdrop-blur-md">
          {proyecto.numero}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-xl font-semibold leading-snug tracking-tight">
          <Link href={proyecto.detalle} className="hover:text-strong">
            {proyecto.titulo}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{proyecto.impacto}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
          {proyecto.stack.map((tech) => (
            <li
              key={tech}
              className="border border-fg/10 bg-white/40 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm font-medium">
          <Link
            href={proyecto.detalle}
            className="arrow-pill pressable inline-flex h-10 items-center gap-2.5 bg-fg px-4 text-bg hover:bg-fg/85"
          >
            Ver caso
            <span className="sr-only">: {proyecto.titulo}</span>
            <LuArrowRight aria-hidden="true" className="arrow-dot h-4 w-4" />
          </Link>
          {proyecto.demo && (
            <a
              href={proyecto.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted hover:text-fg"
            >
              Demo
              <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">de {proyecto.titulo} (abre en otra pestaña)</span>
            </a>
          )}
          {proyecto.repo && (
            <a
              href={proyecto.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
            >
              <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
              Código
              <span className="sr-only">de {proyecto.titulo} (abre en otra pestaña)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
