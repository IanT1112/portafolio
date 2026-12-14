import Image from "next/image";
import { LuMapPin } from "react-icons/lu";
import {
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGoogleads,
  SiGrafana,
  SiMeta,
  SiNextdotjs,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSupabase,
  SiTerraform,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import ArrowPill from "./ArrowPill";
import { especialidades, perfil } from "@/data/perfil";

const TECNOLOGIAS = [
  ["Python", SiPython],
  ["React", SiReact],
  ["Next.js", SiNextdotjs],
  ["FastAPI", SiFastapi],
  ["AWS", FaAws],
  ["Docker", SiDocker],
  ["Terraform", SiTerraform],
  ["GitHub Actions", SiGithubactions],
  ["Grafana", SiGrafana],
  ["PostgreSQL", SiPostgresql],
  ["Supabase", SiSupabase],
  ["Scikit-learn", SiScikitlearn],
  ["Pandas", SiPandas],
  ["Meta Ads", SiMeta],
  ["Google Ads", SiGoogleads],
];

/**
 * Bloque naranja a todo el ancho: nombre grande a la izquierda, foto en el
 * centro (duotono, ver perfil.fotoHero), lema a la derecha y abajo una fila
 * tipo tabla con lo que hago.
 */
export default function Hero() {
  return (
    <section>
      <div className="hero-card relative overflow-hidden text-accent-fg">
        {/* Foto: centrada detrás del texto (desktop) */}
        <div className="pointer-events-none absolute inset-y-0 left-[52%] hidden aspect-square -translate-x-1/2 md:block">
          <Image
            src={perfil.fotoHero}
            alt="Retrato de Ian Tapia sosteniendo un balón de básquet"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-[90rem] flex-col md:min-h-[min(calc(100svh-4rem),54rem)]">
          <div className="hero-enter flex flex-1 flex-col px-5 pt-8 md:px-10 md:pt-10">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium">
              <LuMapPin aria-hidden="true" className="h-4 w-4" />
              {perfil.ubicacion}
            </p>

            <div className="mt-10 grid flex-1 items-center gap-8 md:mt-0 md:grid-cols-[1fr_minmax(0,18rem)] lg:grid-cols-[1fr_minmax(0,20rem)]">
              <div>
                <p className="text-lg font-medium md:text-xl">Hola, soy</p>
                <h1 className="mt-1 font-semibold leading-[0.82] tracking-[-0.06em]">
                  <span className="block text-[clamp(3.5rem,11vw,8rem)]">Ian</span>
                  <span className="block text-[clamp(5rem,17vw,13rem)]">
                    Tapia<span className="text-bg">.</span>
                  </span>
                </h1>
              </div>

              {/* Foto en móvil: debajo del nombre */}
              <div className="relative -mx-5 aspect-square md:hidden">
                <Image src={perfil.fotoHero} alt="" fill sizes="100vw" className="object-cover" />
              </div>

              <div className="md:self-center md:justify-self-end">
                <p className="text-xl font-semibold leading-snug tracking-tight md:text-2xl">{perfil.lema}</p>
                <p className="mt-3 text-sm leading-6 text-accent-fg/75">{perfil.bio}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <ArrowPill href="#proyectos" tono="ink">
                    Ver proyectos
                  </ArrowPill>
                  <ArrowPill href={perfil.cv} tono="inkOutline">
                    CV
                  </ArrowPill>
                </div>
              </div>
            </div>
          </div>

          {/* Fila inferior: lo que hago, como tabla */}
          <ul className="mt-10 grid grid-cols-2 border-t border-accent-fg/25 md:grid-cols-4">
            {especialidades.map((e, i) => (
              <li
                key={e.titulo}
                className={`px-5 py-5 md:px-10 md:py-7 ${i % 2 === 1 ? "border-l" : ""} ${
                  i >= 2 ? "border-t md:border-t-0" : ""
                } ${i === 2 ? "md:border-l" : ""} border-accent-fg/25`}
              >
                <p className="text-base font-semibold tracking-tight md:text-lg">{e.titulo}</p>
                <p className="mt-1 text-xs leading-5 text-accent-fg/70 md:text-sm">{e.detalle}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tecnologías con las que construyo */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-[90rem] px-5 py-6 md:px-10">
          <div className="marquee overflow-hidden">
            <ul className="marquee-track flex w-max gap-10" aria-label="Tecnologías">
              {[...TECNOLOGIAS, ...TECNOLOGIAS].map(([nombre, Icono], i) => (
                <li
                  key={`${nombre}-${i}`}
                  aria-hidden={i >= TECNOLOGIAS.length || undefined}
                  className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-fg/75"
                >
                  <Icono aria-hidden="true" className="h-5 w-5" />
                  {nombre}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
