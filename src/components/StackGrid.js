import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { revealDelay } from "./revealDelay";
import { stack } from "@/data/perfil";

// Stack como tabla: área a la izquierda, herramientas a la derecha.
export default function StackGrid() {
  return (
    <section id="stack" className="border-b border-line">
      <Reveal className="mx-auto max-w-[90rem] px-5 py-14 md:px-10 md:py-20">
        <SectionHeader
          titulo="Con qué trabajo."
          descripcion="Del frontend a la nube: las herramientas que uso para llevar una idea a producción."
          accion={{ href: "#contacto", label: "Hablemos" }}
        />

        <table className="reveal-item mt-10 w-full border-collapse text-left" style={revealDelay(1)}>
          <thead className="sr-only md:not-sr-only">
            <tr className="border-b border-fg text-xs font-medium uppercase tracking-wider text-muted">
              <th scope="col" className="w-16 pb-3 font-medium">N°</th>
              <th scope="col" className="w-64 pb-3 font-medium">Área</th>
              <th scope="col" className="pb-3 font-medium">Herramientas</th>
            </tr>
          </thead>
          <tbody>
            {stack.map((grupo, i) => (
              <tr key={grupo.area} className="flex flex-col gap-2 border-b border-line py-5 md:table-row md:py-0">
                <td className="hidden py-6 align-top font-mono text-xs text-muted md:table-cell">
                  {String(i + 1).padStart(2, "0")}
                </td>
                <th scope="row" className="align-top md:py-5">
                  <span className="inline-block bg-accent px-3 py-1.5 text-base font-semibold tracking-tight text-accent-fg md:text-lg">
                    {grupo.area}
                  </span>
                </th>
                <td className="align-top md:py-6">
                  <ul className="flex flex-wrap gap-x-1 gap-y-1 text-base leading-7 text-fg/80 md:pt-1.5">
                    {grupo.items.map((item, j) => (
                      <li key={item}>
                        {item}
                        {j < grupo.items.length - 1 && <span aria-hidden="true" className="px-2 text-line">/</span>}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}
