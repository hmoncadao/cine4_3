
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
        Paquete 1:
        <br />
        Cine al aire libre
      </>
    ),
    description:
      "Devolvemos el cine a las plazas, patios y espacios públicos. Creamos experiencias cinematográficas colectivas que recuperan el encuentro entre vecinos y transforman los espacios cotidianos en lugares de cultura.",
    image: "/images/servicio-cine-aire-libre.jpg",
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
      Paquete 2:
      <br />
      Cine, educación y memoria
    </>
  ),
    description:
      "Utilizamos el cine como herramienta educativa y de conexión entre generaciones. Recuperamos historias, recuerdos y experiencias vinculadas a las antiguas salas cinematográficas y a la memoria de los barrios.",
    image: "/images/servicio-memoria.jpg",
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
        Paquete 3:
        <br />
        Eventos culturales y privados
      </>
    ),
    description:
      "Diseñamos propuestas audiovisuales para encuentros, celebraciones y eventos especiales. Adaptamos cada experiencia al espacio, al público y a la identidad de cada proyecto.",
    image: "/images/servicio-eventos.jpg",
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
        <div className="mx-auto flex max-w-[1440px] flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#DCC0BD] py-3">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#500606]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#500606]">
                NUESTROS SERVICIOS
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#564240]">
              CULTURA · MEMORIA · COMUNIDAD
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
                EL CINE COMO PUNTO DE ENCUENTRO
              </span>
              <h1 className="max-w-4xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#2A2420] md:text-6xl lg:text-7xl">
                Llevamos la magia del cine a cada rincón.
              </h1>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4">
              <p className="text-base leading-relaxed text-[#564240]">
                Creamos experiencias culturales que conectan personas,
                recuperan recuerdos y devuelven la vida a los espacios
                compartidos a través del cine.
              </p>
              <Link
                href="#servicios"
                className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:text-[#805603]"
              >
                DESCUBRE LO QUE HACEMOS
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* IMAGEN PRINCIPAL */}
          <div className="group relative h-[300px] overflow-hidden rounded-sm bg-[#2A2420] md:h-[440px] lg:h-[520px]">
            <img
              src="/images/servicios-portada.jpg"
              alt="Una proyección cinematográfica al aire libre"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D1C15]/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-between gap-4 p-5 text-[#FEF9EE] md:flex-row md:items-end md:p-9">
              <div>
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6BD67]">
                  NUESTRA FILOSOFÍA
                </span>
                <h2 className="max-w-2xl font-serif text-3xl leading-tight md:text-4xl">
                  Mucho más que proyectar una película.
                </h2>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#FEF9EE]/80">
                REVIVIR EL BARRIO A TRAVÉS DEL CINE
              </span>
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
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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

          
          
{/* BOTÓN GENERAL DE CONTACTO: DEBAJO DE LAS TRES TARJETAS */}
          <div className="mt-9 flex justify-center">
            <Link
              href="/contacto"
              className="group inline-flex min-w-[280px] items-center justify-between gap-8 bg-[#500606] px-8 py-5 text-left text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#6E1D19]"
            >
              ¿Te interesa? ¡CONTACTA!
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

        </div>

      </section>

      

      {/* SECCIÓN 3: PROYECTOS A MEDIDA */}
      <section className="bg-[#500606] px-5 py-16 text-[#FEF9EE] md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-[#F6BD67]">
              CADA PROYECTO ES DIFERENTE
            </span>

            <h2 className="mb-6 font-serif text-4xl leading-tight md:text-5xl">
              Diseñamos experiencias a la medida de cada lugar.
            </h2>

            <p className="mb-8 max-w-xl text-sm leading-relaxed text-[#FEF9EE]/80">
              No existen dos espacios iguales ni dos comunidades con las
              mismas historias. Por eso escuchamos cada propuesta y adaptamos
              las actividades a las necesidades, los públicos y los objetivos
              de cada proyecto.
            </p>

            <Link
              href="/contacto"
              className="inline-flex items-center gap-3 rounded-sm bg-[#FEF9EE] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:bg-[#F6BD67]"
            >
              CUÉNTANOS TU IDEA
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <div className="flex min-h-48 flex-col justify-between rounded-sm bg-[#6E1D19] p-5 md:min-h-56 md:p-7">
              <MapPin size={26} className="text-[#F6BD67]" />
              <div>
                <h3 className="mb-2 font-serif text-2xl">Cada lugar</h3>
                <p className="text-xs leading-relaxed text-[#FEF9EE]/70">
                  Plazas, colegios, espacios culturales y lugares con historia.
                </p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 flex-col justify-between rounded-sm bg-[#6E1D19] p-5 md:mt-12 md:min-h-56 md:p-7">
              <Users size={26} className="text-[#F6BD67]" />
              <div>
                <h3 className="mb-2 font-serif text-2xl">Cada público</h3>
                <p className="text-xs leading-relaxed text-[#FEF9EE]/70">
                  Niños, jóvenes, mayores, familias y colectivos.
                </p>
              </div>
            </div>

            <div className="flex min-h-48 flex-col justify-between rounded-sm bg-[#6E1D19] p-5 md:min-h-56 md:p-7">
              <CalendarDays size={26} className="text-[#F6BD67]" />
              <div>
                <h3 className="mb-2 font-serif text-2xl">Cada ocasión</h3>
                <p className="text-xs leading-relaxed text-[#FEF9EE]/70">
                  Programaciones culturales, encuentros y celebraciones.
                </p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 flex-col justify-between rounded-sm bg-[#6E1D19] p-5 md:mt-12 md:min-h-56 md:p-7">
              <Camera size={26} className="text-[#F6BD67]" />
              <div>
                <h3 className="mb-2 font-serif text-2xl">Cada historia</h3>
                <p className="text-xs leading-relaxed text-[#FEF9EE]/70">
                  Memoria audiovisual, patrimonio y cultura compartida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: CÓMO TRABAJAMOS */}
      <section className="bg-[#F8F3E8] px-5 py-16 md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
              DEL PRIMER CONTACTO A LA PROYECCIÓN
            </span>
            <h2 className="font-serif text-4xl text-[#2A2420] md:text-5xl">
              Así damos forma a cada proyecto.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#564240]">
              Trabajamos desde la escucha y la colaboración para construir
              experiencias culturales con sentido.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex flex-col border-t border-[#DCC0BD] pt-6"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-serif text-4xl text-[#500606]">
                      {step.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-[#805603]"
                    />
                  </div>
                  <h3 className="mb-3 font-serif text-2xl text-[#2A2420]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#564240]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 5: LLAMADA A LA ACCIÓN */}
      <section className="bg-[#FEF9EE] px-5 py-20 md:px-10 lg:px-16 lg:py-28">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-sm bg-[#2A2420] px-7 py-14 text-center md:px-16 md:py-20">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#F6BD67]/20" />
          <div className="absolute -bottom-36 -left-16 h-80 w-80 rounded-full border border-[#F6BD67]/20" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center">
            <span className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6BD67]">
              EMPECEMOS A DARLE FORMA
            </span>

            <h2 className="font-serif text-4xl leading-tight text-[#FEF9EE] md:text-6xl">
              ¿Tienes un proyecto en mente?
            </h2>

            <p className="mb-8 mt-5 max-w-xl text-sm leading-relaxed text-[#FEF9EE]/75">
              Nos encantará conocer tu propuesta y explorar juntos nuevas
              formas de llevar el cine a los espacios y a las personas.
            </p>

            <Link
              href="/contacto"
              className="inline-flex items-center gap-3 rounded-sm bg-[#FEF9EE] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:bg-[#F6BD67]"
            >
              CONTACTA CON NOSOTROS
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
