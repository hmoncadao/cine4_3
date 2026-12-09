
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Film,
  GraduationCap,
  Building2,
  Users,
  MapPin,
  CalendarDays,
  Clapperboard,
  Heart,
  Camera,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ChevronDown,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "MUNICIPIOS Y ESPACIOS PÚBLICOS",
    title: (
      <>
        Paquete 1
        <br />
      </>
    ),
    description:
      "Pensado para programaciones periódicas (mensuales o quincenales) en plazas o casa de cultura. Paquete enfocado para ayuntamientos.",
    image: "/images/paquete-1.547Z",
    imageAlt: "Proyección de cine al aire libre en una plaza",
    icon: Film,
    features: [
      "Proyecciones cinematográficas en espacios públicos.",
      "Programaciones culturales para municipios.",
      "Sesiones especiales y ciclos temáticos.",
      "Actividades para todas las generaciones.",
    ],
    includesTitle: "Una experiencia de cine al aire libre",
    includesDescription:
      "Una propuesta cultural adaptada al municipio, al espacio disponible y al público participante.",
    includes: [
      "Pantalla exterior homologada.",
      "Proyector láser y equipo de sonido con limitador acústico.",
      "Lote de entre 80 y 100 butacas plegables.",
      "Transporte, montaje, demontaje y técnico de cabina.",
      "Gestión de la licencia de exhibición.",
      "Baños portátiles.",
      "Seguridad para el control del perímetro.",
    ],
  },
  {
    number: "02",
    category: "EDUCACIÓN, ASOCIACIONES Y MAYORES",

    title: (
    <>
      Paquete 2
      <br />
    </>
  ),
    description:
      "Paquete para visitas organizadas en temporada escolar o campañas de mayores de la provincia. Pensado para diputación, colegios o asociaciones de mayores.",
    image: "/images/paquete-2.547Z",
    imageAlt: "Material cinematográfico antiguo y bobinas de película",
    icon: GraduationCap,
    features: [
      "Talleres educativos sobre historia del cine.",
      "Actividades intergeneracionales.",
      "Recuperación de recuerdos de antiguos cines.",
      "Rutas históricas y recorridos cinematográficos.",
    ],
    includesTitle: "Aprender y recuperar la memoria",
    includesDescription:
      "Actividades participativas que utilizan el cine para transmitir conocimientos y recuperar historias personales y colectivas.",
    includes: [
      "Ruta guiada a pie, personalizada según el público. Recorrido interactivo por el centro histórico descubriendo dónde estaban los antiguos cines y anécdotas de rodajes, con paradas en las placas QR.",
      "Proyección cinematográfica adaptada al público. Todos los materiales necesarios estarán incluidos para que la experiencia sea completa. ",
      "Encuentro didáctico y animación. Dinamización de 20/30 minutos con un actor/actriz o personaje relevante que realizará una charla amena sobre la película vista o un juego proactivo que sirva de aprendizaje. ",
    ],
  },
  {
    number: "03",
    category: "EMPRESAS, ENTIDADES Y COLECTIVOS",
    title: (
      <>
        Paquete 3
        <br />
      </>
    ),
    description:
      "Diseñado espacialmente para empresas que celebran aniversarios o eventos de marcas que tienen lugar en espacios privados.",
    image: "/images/paquete-3.547Z",
    imageAlt: "Evento cinematográfico al aire libre con ambiente acogedor",
    icon: Building2,
    features: [
      "Proyecciones para asociaciones y colectivos.",
      "Eventos culturales y celebraciones.",
      "Actividades audiovisuales para empresas.",
      "Programaciones y sesiones personalizadas.",
    ],
    includesTitle: "Un evento diseñado para tu ocasión",
    includesDescription:
      "Propuestas audiovisuales personalizadas para entidades, empresas y colectivos que buscan una experiencia cultural diferente.",
    includes: [
      "Pantalla exterior homologada.",
      "Proyector láser y equipo de sonido con limitador acústico.",
      "Lote de entre 80 y 100 butacas plegables.",
      "Transporte, montaje, demontaje y técnico de cabina.",
      "Gestión de la licencia de exhibición.",
      "Baños portátiles.",
      "Seguridad para el control del perímetro.",
      "Opción a proyección de videos coorporativos.",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Nos cuentas tu idea",
    description:
      "Conocemos tu espacio, el público al que quieres llegar y qué tipo de actividad tienes en mente.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Diseñamos la propuesta",
    description:
      "Preparamos una propuesta adaptada a las características y objetivos de tu proyecto.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Preparamos la experiencia",
    description:
      "Organizamos los contenidos, los recursos y los detalles necesarios para desarrollar la actividad.",
    icon: Clapperboard,
  },
  {
    number: "04",
    title: "El cine vuelve a encontrarnos",
    description:
      "Llevamos a cabo la actividad y hacemos que el cine vuelva a convertirse en una experiencia compartida.",
    icon: Heart,
  },
];

export default function ServiciosPage() {
  const [openServices, setOpenServices] = useState<number[]>([]);

  const toggleService = (index: number) => {
    setOpenServices((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="w-full bg-[#FEF9EE] text-[#1D1C15]">


{/* SECCIÓN 1: CABECERA EDITORIAL */}
<section className="bg-[#F8F3E8] px-5 py-16 md:px-10 lg:px-16 lg:py-24">
  <div className="mx-auto max-w-[1440px]">



    {/* TEXTO E IMAGEN */}
    <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] lg:gap-20">

      {/* TEXTO A LA IZQUIERDA */}
      <div className="flex flex-col items-start py-4 md:py-8">
        <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
          EL CINE COMO PUNTO DE ENCUENTRO
        </span>

        <h1 className="max-w-3xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#2A2420] md:text-6xl lg:text-7xl">
          Llevamos la magia del cine a cada rincón.
        </h1>

        <p className="mt-8 max-w-lg text-base leading-8 text-[#564240]">
          Los códigos QR estarán en los sitios que antiguamente fueron un cine de barrio. 
          En éstos encontrarás vídeos nostálgicos de personas que en algún momento acudieron a alguno de estos cines y fotos de cómo era antiguamente el edificio.

        </p>

        <Link
          href="#servicios"
          className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:text-[#805603]"
        >
          DESCUBRE LO QUE HACEMOS
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* IMAGEN VERTICAL A LA DERECHA */}
      <div className="relative mx-auto w-full max-w-[460px] md:ml-auto">
        <div className="absolute -right-3 -top-3 h-full w-full border border-[#500606] bg-[#500606]" />

        <div className="group relative aspect-[4/5] w-full overflow-hidden bg-[#2A2420]">
          <img
            src="/images/qr.png"
            alt="Una proyección cinematográfica al aire libre"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>

    </div>
  </div>
</section>


      {/* SECCIÓN 2: SERVICIOS PRINCIPALES */}
      <section
        id="servicios"
        className="scroll-mt-28 bg-[#FEF9EE] px-5 py-16 md:px-10 lg:px-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-12">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
                LO QUE HACEMOS
              </span>
              <h2 className="font-serif text-4xl text-[#2A2420] md:text-5xl">
                Proyectos con vocación cultural.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#564240]">
              Tres líneas de trabajo que comparten una misma idea: acercar el
              cine a las personas y convertirlo en una experiencia colectiva.
              Paquetes que se adaptan a cualquier necesidad.
            </p>
          </div>

          {/* TARJETAS DE SERVICIOS */}
          <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-start">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isOpen = openServices.includes(index);

              return (
                <article
                    key={service.number}
                    className="group flex w-full flex-col self-start overflow-hidden rounded-sm border border-[#E7E0D4] bg-white transition-shadow duration-300 hover:shadow-lg lg:w-1/3"
                    >
                    <div className="relative h-60 shrink-0 overflow-hidden bg-[#EDE8DD]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover object-[center_10%] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 rounded-sm bg-[#FEF9EE]/95 px-3 py-2 text-[10px] font-semibold tracking-widest text-[#500606]">
                      {service.number}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="mb-4 flex items-center gap-2 text-[#805603]">
                      <Icon size={19} strokeWidth={1.6} />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.15em]">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="mb-4 font-serif text-3xl text-[#500606]">
                      {service.title}
                    </h3>

                    <p className="mb-6 text-sm leading-relaxed text-[#564240]">
                      {service.description}
                    </p>

                    <div className="mb-7 flex flex-col gap-3 border-t border-[#E7E0D4] pt-5">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#805603]"
                            strokeWidth={1.6}
                          />
                          <span className="text-xs leading-relaxed text-[#564240]">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    
          

                  {/* DESPLEGABLE INDEPENDIENTE */}
                  <button
                    type="button"
                    onClick={() => toggleService(index)}
                    aria-expanded={isOpen}
                    aria-controls={`service-includes-${index}`}
                    className="mt-auto flex w-full items-center justify-between border-t border-[#E7E0D4] pt-5 text-left text-[10px] font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:text-[#805603]"
                                      >
                      ¿Qué incluye este paquete?
                      <ChevronDown
                        size={17}
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>


                    {isOpen && (
                      <div
                        id={`service-includes-${index}`}
                        className="mt-4 rounded-sm bg-[#F2EDE2] p-4"
                      >
                        <h4 className="mb-2 font-serif text-xl text-[#500606]">
                          {service.includesTitle}
                        </h4>

                        <p className="mb-4 text-xs leading-relaxed text-[#564240]">
                          {service.includesDescription}
                        </p>

                        <ul className="flex flex-col gap-3">
                          {service.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#564240]"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#805603]"
                                strokeWidth={1.6}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
            
          </div>
        </div>

      </section>


      {/* SECCIÓN 3: CONTRATACIÓN */}
      <section className="relative overflow-hidden bg-[#500606] px-5 py-16 text-[#FEF9EE] sm:px-8 md:py-20 lg:px-16">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#F6BD67]/20" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#F6BD67]/20" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-3xl">
            <span className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F6BD67]">
              <span className="h-px w-8 bg-[#F6BD67]" />
              HAGAMOS ALGO JUNTOS
            </span>

            <h2 className="font-serif text-4xl leading-tight text-[#FEF9EE] sm:text-5xl lg:text-6xl">
              ¿Tienes interés en alguno de nuestros 
              <span className="italic text-[#F6BD67]"> paquetes?</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#F5E9DD]/85 sm:text-base">
              Envianos tu idea y nos pondremos en contacto contigo para adaptar el paquete que mejor se adapte a tus necesidades.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-center">
            <Link
              href="/quienes-somos#contacto"
              className="group inline-flex items-center gap-4 rounded-full bg-[#F6BD67] px-7 py-4 text-xs font-bold uppercase tracking-[0.13em] text-[#500606] transition-all duration-300 hover:bg-[#FEF9EE] hover:shadow-xl"
            >
              Contratar un servicio
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span className="text-center text-[10px] uppercase tracking-[0.14em] text-[#F5E9DD]/65">
              Cuéntanos tu idea sin compromiso
            </span>
          </div>
        </div>
      </section>



    
    </div>
  );
}
