import Image from "next/image";
import Reveal from "./Reveal";
import { revealDelay } from "./revealDelay";
import { sobreMi } from "@/data/perfil";

// Desfase vertical de cada columna: rompe la grilla para el look "collage".
const DESFASE = ["", "mt-8 md:mt-12", "mt-16 md:mt-24"];

/**
 * Texto a la izquierda + collage a la derecha.
 * 3 columnas desfasadas; cada foto con su proporción real (sin recortes) y
 * una inclinación leve. Al pasar el mouse la foto se endereza.
 */
export default function SobreMi() {
  const columnas = [1, 2, 3].map((n) => sobreMi.fotos.filter((f) => f.columna === n));

  return (
    <section id="sobre-mi" className="border-b border-line">
      <Reveal className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 py-14 md:grid-cols-[1fr_1.35fr] md:gap-12 md:px-10 md:py-20 lg:gap-20">
        <div className="reveal-item" style={revealDelay(2)}>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
            {sobreMi.titulo}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-muted">
            {sobreMi.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          {/* Destacados como fila de tabla */}
          <dl className="mt-10 grid grid-cols-1 border-y border-line sm:grid-cols-3">
            {sobreMi.destacados.map(([titulo, detalle], i) => (
              <div
                key={titulo}
                className={`py-4 sm:px-4 sm:first:pl-0 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}
              >
                <dt className="text-xs text-muted">{titulo}</dt>
                <dd className="mt-1 text-sm font-medium">{detalle}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-3 items-start gap-3 md:gap-5">
          {columnas.map((fotos, c) => (
            <div key={fotos[0]?.src ?? c} className={`flex flex-col gap-4 md:gap-6 ${DESFASE[c]}`}>
              {fotos.map((foto) => (
                <Foto key={foto.src} foto={foto} style={revealDelay(sobreMi.fotos.indexOf(foto))} />
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Foto({ foto, style }) {
  return (
    <figure className="reveal-item" style={style}>
      <div
        className="about-photo border border-fg/10 bg-card p-1 shadow-[0_14px_30px_-18px_rgb(18_24_19/0.35)] sm:p-1.5"
        style={{ "--giro": `${foto.giro ?? 0}deg` }}
      >
        <div className="relative overflow-hidden" style={{ aspectRatio: `${foto.ancho} / ${foto.alto}` }}>
          <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 32vw, 300px" className="object-cover" />
        </div>
      </div>
      {foto.pie && (
        <figcaption className="mt-2 truncate px-1 font-mono text-[10px] text-muted sm:text-[11px]">{foto.pie}</figcaption>
      )}
    </figure>
  );
}
