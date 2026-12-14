"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { revealDelay } from "./revealDelay";
import RubroIcon from "./RubroIcon";
import SectionHeader from "./SectionHeader";
import { proyectos, proyectosDeRubro, rubroPorId, rubros } from "@/data/proyectos";

/**
 * Rubros + carrusel de proyectos comparten el filtro.
 * - Click fija el rubro (toggle). Hover con mouse lo previsualiza.
 * - En carrusel se filtra (no se atenúa): con 1–3 cards visibles, un
 *   proyecto atenuado fuera de vista no comunica nada.
 * - Scroll nativo con scroll-snap: swipe en móvil, flechas y teclado en desktop.
 *   Sin autoplay.
 */
export default function ProjectExplorer({ showIndustries = true, headingLevel = "h2" }) {
  const [activo, setActivo] = useState(null);
  const [preview, setPreview] = useState(null);
  const [bordes, setBordes] = useState({ inicio: true, fin: false });
  const seccionRef = useRef(null);
  const pistaRef = useRef(null);

  const filtro = preview ?? activo;
  const visibles = filtro ? proyectosDeRubro(filtro) : proyectos;
  const Heading = headingLevel;

  const actualizarBordes = useCallback(() => {
    const pista = pistaRef.current;
    if (!pista) return;
    const inicio = pista.scrollLeft <= 4;
    const fin = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
    // React descarta el render si el objeto resultante no cambia de valores
    setBordes((b) => (b.inicio === inicio && b.fin === fin ? b : { inicio, fin }));
  }, []);

  // Al cambiar el filtro: volver al inicio y recalcular flechas.
  useEffect(() => {
    const pista = pistaRef.current;
    if (!pista) return;
    pista.scrollTo({ left: 0 });
    actualizarBordes();
  }, [filtro, actualizarBordes]);

  useEffect(() => {
    window.addEventListener("resize", actualizarBordes);
    return () => window.removeEventListener("resize", actualizarBordes);
  }, [actualizarBordes]);

  const mover = (direccion) => {
    const pista = pistaRef.current;
    const card = pista?.querySelector("li");
    if (!pista || !card) return;
    const gap = parseFloat(getComputedStyle(pista).columnGap) || 0;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pista.scrollBy({
      left: direccion * (card.getBoundingClientRect().width + gap),
      behavior: reducir ? "auto" : "smooth",
    });
  };

  const alternar = (id, { desplazar = false } = {}) => {
    const siguiente = activo === id ? null : id;
    setActivo(siguiente);
    setPreview(null);

    // Si el carrusel está fuera de vista (móvil), llévalo hasta él.
    const seccion = seccionRef.current;
    if (desplazar && siguiente && seccion) {
      const top = seccion.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.85) seccion.scrollIntoView({ block: "start" });
    }
  };

  const previsualizar = (id) => (e) => {
    if (e.pointerType === "mouse") setPreview(id);
  };
  const limpiarPreview = (e) => {
    if (e.pointerType === "mouse") setPreview(null);
  };

  return (
    <>
      {showIndustries && (
        <section id="rubros" className="border-b border-line">
          <Reveal className="mx-auto max-w-[90rem] px-5 py-14 md:px-10 md:py-20">
            <SectionHeader
              titulo="Dónde he aplicado tecnología."
              descripcion="Elige un rubro para filtrar los proyectos."
            />

            {/* Tabla de rubros: cada fila es un botón que filtra el carrusel */}
            <div className="reveal-item mt-10" style={revealDelay(1)}>
              <div
                aria-hidden="true"
                className="hidden grid-cols-[4rem_1.1fr_2fr_8rem_2rem] gap-6 border-b border-fg pb-3 text-xs font-medium uppercase tracking-wider text-muted md:grid"
              >
                <span>N°</span>
                <span>Rubro</span>
                <span>Proyectos</span>
                <span className="text-right">Cantidad</span>
                <span />
              </div>
              <ul>
                {rubros.map((rubro, i) => {
                  const relacionados = proyectosDeRubro(rubro.id);
                  const seleccionado = activo === rubro.id;
                  return (
                    <li key={rubro.id} className="border-b border-line">
                      <button
                        type="button"
                        aria-pressed={seleccionado}
                        onClick={() => alternar(rubro.id, { desplazar: true })}
                        onPointerEnter={previsualizar(rubro.id)}
                        onPointerLeave={limpiarPreview}
                        className={`group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-1 px-2 py-5 text-left transition-colors duration-150 md:grid-cols-[4rem_1.1fr_2fr_8rem_2rem] md:gap-6 md:px-0 ${
                          seleccionado ? "bg-fg/[0.06]" : "hover:bg-fg/[0.03]"
                        }`}
                      >
                        <span className="font-mono text-xs text-muted md:pl-2">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex items-center gap-3 text-base font-semibold tracking-tight md:text-lg">
                          <RubroIcon icono={rubro.icono} className="h-4 w-4 shrink-0 text-muted" />
                          {rubro.nombre}
                        </span>
                        <span className="col-start-2 text-sm text-muted md:col-start-auto">
                          {relacionados.map((p) => p.titulo).join(" · ")}
                        </span>
                        <span className="row-start-1 col-start-3 text-right font-mono text-xs text-muted md:col-start-auto md:row-start-auto">
                          {relacionados.length} {relacionados.length === 1 ? "proyecto" : "proyectos"}
                        </span>
                        <LuArrowRight
                          aria-hidden="true"
                          className={`hidden h-4 w-4 justify-self-end transition-transform duration-200 md:block ${
                            seleccionado ? "rotate-90 text-fg" : "text-muted group-hover:translate-x-1"
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </section>
      )}

      <section id="proyectos" ref={seccionRef} className="border-b border-line">
        <Reveal className="mx-auto max-w-[90rem] px-5 py-14 md:px-10 md:py-20">
          <SectionHeader
            as={Heading}
            titulo="Lo que he construido."
            descripcion="Productos reales, de la idea al despliegue: IA, datos, automatización e infraestructura."
          >
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-muted" aria-live="polite">
                {filtro
                  ? `${visibles.length} de ${proyectos.length} en ${rubroPorId[filtro].nombre}`
                  : `${proyectos.length} proyectos`}
              </p>
              <div className="hidden md:flex">
                {[
                  [-1, "Proyecto anterior", LuArrowLeft, bordes.inicio],
                  [1, "Proyecto siguiente", LuArrowRight, bordes.fin],
                ].map(([dir, label, Icono, deshabilitado]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => mover(dir)}
                    disabled={deshabilitado}
                    aria-label={label}
                    aria-controls="carrusel-proyectos"
                    className="pressable grid h-11 w-11 place-items-center border border-fg/25 first:border-r-0 hover:bg-fg hover:text-bg disabled:pointer-events-none disabled:opacity-35"
                  >
                    <Icono aria-hidden="true" className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </SectionHeader>

          {/* Filtros como pestañas. min-w-0: un fieldset no deja hacer overflow-x sin esto */}
          <fieldset
            className="reveal-item no-scrollbar -mx-5 mt-10 flex min-w-0 gap-1.5 overflow-x-auto border-0 px-5 md:mx-0 md:flex-wrap md:px-0"
            style={revealDelay(1)}
          >
            <legend className="sr-only">Filtrar por rubro</legend>
            {[{ id: null, nombre: "Todos" }, ...rubros].map((r) => {
              const seleccionado = activo === r.id;
              return (
                <button
                  key={r.id ?? "todos"}
                  type="button"
                  aria-pressed={seleccionado}
                  onClick={() => (r.id ? alternar(r.id) : setActivo(null))}
                  className={`pressable h-9 shrink-0 whitespace-nowrap px-4 text-sm transition-colors duration-150 ${
                    seleccionado
                      ? "bg-accent font-medium text-accent-fg"
                      : "bg-accent-soft/60 text-fg/75 hover:bg-accent-soft hover:text-fg"
                  }`}
                >
                  {r.nombre}
                </button>
              );
            })}
          </fieldset>

          <ul
            id="carrusel-proyectos"
            ref={pistaRef}
            onScroll={actualizarBordes}
            tabIndex={0}
            aria-label="Carrusel de proyectos. Desliza o usa las flechas del teclado."
            className="carousel no-scrollbar -mx-5 mt-10 flex gap-5 overflow-x-auto px-5 pb-6 md:mx-0 md:px-0"
          >
            {visibles.map((p, i) => (
              <li
                key={p.slug}
                className="reveal-item carousel-item w-[85%] flex-none sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
                style={revealDelay(i + 2)}
              >
                <ProjectCard proyecto={p} destacado={Boolean(filtro)} />
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
