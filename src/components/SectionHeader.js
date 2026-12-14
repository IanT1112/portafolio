import ArrowPill from "./ArrowPill";

/**
 * Encabezado partido: título grande a la izquierda, frase + acción a la
 * derecha. Aprovecha los dos costados en vez de centrar todo.
 */
export default function SectionHeader({ titulo, descripcion, accion, as: Heading = "h2", children }) {
  return (
    <div className="reveal-item grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
      <Heading className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
        {titulo}
      </Heading>
      {(descripcion || accion || children) && (
        <div className="md:max-w-md md:justify-self-end">
          {descripcion && <p className="text-base leading-7 text-muted md:text-lg">{descripcion}</p>}
          {accion && (
            <div className="mt-5">
              <ArrowPill href={accion.href} tono="outline">
                {accion.label}
              </ArrowPill>
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
