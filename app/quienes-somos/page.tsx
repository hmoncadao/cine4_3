
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Film,
  Camera,
  MapPin,
  Archive,
  Heart,
  Clapperboard,
  Users,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  Projector,
  ScanEye,
} from "lucide-react";

export default function QuienesSomosPage() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Confirmación visual. El formulario aún no está conectado
    // a ningún servicio de envío de mensajes.
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FEF9EE] text-[#2A2420]">

      {/* CABECERA EDITORIAL */}
      <section className="bg-[#F2EDE2] px-6 py-4 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#564240] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#500606]">Cine 4:3</span>
            <span className="text-[#C9B9A5]">•</span>
            <span>Quiénes somos</span>
          </div>

          <div className="flex items-center gap-3 text-[#805603]">
            <span>Memoria cinematográfica</span>
            <span>•</span>
            <span>Granada</span>
          </div>
        </div>
      </section>

      {/* HERO */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-12 lg:grid-cols-12">

            <div className="lg:col-span-8">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-9 bg-[#805603]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#805603]">
                  Identidad · Memoria · Cultura
                </span>
              </div>

              <h1 className="max-w-5xl font-serif text-5xl leading-[1.08] tracking-tight text-[#500606] md:text-7xl lg:text-8xl">
                Revivir el barrio
                <br />
                <span className="italic">
                  a través del cine.
                </span>
              </h1>

              <p className="mt-9 max-w-2xl text-lg leading-8 text-[#564240] md:text-xl">
                Cine 4:3 nace de una idea: recuperar la memoria de los antiguos
                cines y reconocer el papel que tuvieron en la vida de nuestros
                barrios. Queremos volver a mirar esos espacios, escuchar sus
                historias y acercar el cine a la comunidad.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/cines-con-historia"
                  className="group inline-flex items-center gap-4 bg-[#500606] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6E1D19]"
                >
                  Explorar los cines
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/archivo-abierto"
                  className="inline-flex items-center gap-3 border border-[#D9CBB9] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#500606] transition-colors hover:border-[#500606]"
                >
                  Compartir un recuerdo
                </Link>
              </div>
            </div>

            <div className="bg-[#F8F3E8] p-7 lg:col-span-4 lg:p-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                Nuestra mirada
              </span>

              <p className="mt-6 font-serif text-2xl leading-relaxed text-[#500606] md:text-3xl">
                El cine es mucho más que una pantalla: es un lugar de encuentro,
                recuerdos compartidos y vida de barrio.
              </p>

              <div className="mt-8 border-t border-[#E7D9C9] pt-5">
                <span className="text-xs leading-6 text-[#564240]">
                  Un proyecto para recuperar historias, espacios y experiencias
                  vinculadas a la cultura cinematográfica.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="bg-[#F2EDE2] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          {/* ENCABEZADO */}
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
                Quiénes somos
              </span>

              <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
                Las personas detrás
                <br />
                <span className="italic">de Cine 4:3.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#564240]">
              Un equipo unido por el interés en el cine, la cultura y la memoria
              de nuestros barrios. Cinco miradas que trabajan para devolver
              protagonismo a las salas y a sus historias.
            </p>
          </div>

          {/* TARJETAS DEL EQUIPO */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {/* INTEGRANTE 01 */}
            <article className="group flex min-h-[300px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-8">

              <div className="mb-10 flex items-start justify-between">
                <span className="font-serif text-5xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
                  01
                </span>

                <span className="h-9 w-9 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
              </div>

              <div className="mt-auto">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Coordinación
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#500606]">
                  Natalia Moncada Ocaña
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#564240]">
                  Descripción breve sobre su papel dentro del proyecto y sus
                  principales responsabilidades.
                </p>
              </div>
            </article>

            {/* INTEGRANTE 02 */}
            <article className="group flex min-h-[300px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-8">

              <div className="mb-10 flex items-start justify-between">
                <span className="font-serif text-5xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
                  02
                </span>

                <span className="h-9 w-9 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
              </div>

              <div className="mt-auto">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Investigación
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#500606]">
                  Ángel Romero Capitán 
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#564240]">
                  Descripción breve sobre su papel dentro del proyecto y sus
                  principales responsabilidades.
                </p>
              </div>
            </article>

            {/* INTEGRANTE 03 */}
            <article className="group flex min-h-[300px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-8">

              <div className="mb-10 flex items-start justify-between">
                <span className="font-serif text-5xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
                  03
                </span>

                <span className="h-9 w-9 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
              </div>

              <div className="mt-auto">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Comunicación
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#500606]">
                  Isaac Sánchez Cañadas
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#564240]">
                  Descripción breve sobre su papel dentro del proyecto y sus
                  principales responsabilidades.
                </p>
              </div>
            </article>

            {/* INTEGRANTE 04 */}
            <article className="group flex min-h-[300px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-8">

              <div className="mb-10 flex items-start justify-between">
                <span className="font-serif text-5xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
                  04
                </span>

                <span className="h-9 w-9 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
              </div>

              <div className="mt-auto">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Diseño y creatividad
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#500606]">
                  Yeray Sierra Guerrero
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#564240]">
                  Descripción breve sobre su papel dentro del proyecto y sus
                  principales responsabilidades.
                </p>
              </div>
            </article>

            {/* INTEGRANTE 05 */}
            <article className="group flex min-h-[300px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-8">

              <div className="mb-10 flex items-start justify-between">
                <span className="font-serif text-5xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
                  05
                </span>

                <span className="h-9 w-9 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
              </div>

              <div className="mt-auto">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Producción y gestión
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#500606]">
                  Karla Sierra Santamaria
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#564240]">
                  Descripción breve sobre su papel dentro del proyecto y sus
                  principales responsabilidades.
                </p>
              </div>
            </article>

          </div>

          {/* CIERRE */}
          <div className="mt-12 border-t border-[#DCCFBE] pt-8">
            <p className="font-serif text-xl italic text-[#500606]">
              Cinco personas, una misma pasión: mantener viva la memoria del cine.
            </p>
          </div>

        </div>
      </section>


      {/* IMAGEN Y MEMORIA */}
      <section className="bg-[#F8F3E8] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">

          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <Archive size={19} className="text-[#805603]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
                Memoria cinematográfica
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
              Cada cine guarda
              <br />
              <span className="italic">una historia.</span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#564240]">
              <p>
                Durante décadas, las salas de cine fueron lugares esenciales
                para la vida social y cultural de los barrios. En ellas se
                compartían películas, encuentros, primeras citas y recuerdos
                que todavía permanecen en la memoria de muchas personas.
              </p>

              <p>
                Con el paso del tiempo, muchos de aquellos espacios cerraron,
                cambiaron de uso o desaparecieron. Sin embargo, su historia
                continúa viva en las fotografías, los documentos y los relatos
                de quienes los conocieron.
              </p>

              <p>
                Cine 4:3 quiere contribuir a recuperar ese patrimonio y hacerlo
                accesible a nuevas generaciones.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#2A2420]">
              <img
                src="/images/cine-historico.jpg"
                alt="Imagen de un antiguo cine"
                className="aspect-[4/3] w-full object-cover sepia-[0.15]"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1D1C15]/80 to-transparent p-6 md:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6BD67]">
                  Archivo · Patrimonio · Comunidad
                </p>
                <p className="mt-2 font-serif text-2xl text-white md:text-3xl">
                  La memoria también se proyecta.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-[#89726F]">
              <span>Cine 4:3 · Archivo visual</span>
              <span>Granada</span>
            </div>
          </div>

        </div>
      </section>

      {/* MANIFIESTO */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-12">

            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <BookOpen size={19} className="text-[#805603]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
                  Nuestra filosofía
                </span>
              </div>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
                El cine pertenece
                <span className="italic"> a todos.</span>
              </h2>

              <p className="mt-7 text-sm leading-7 text-[#564240]">
                Defendemos una cultura cinematográfica cercana, participativa
                y conectada con la historia de los lugares que habitamos.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-7 text-base leading-8 text-[#564240] md:text-lg">
                <p>
                  El cine fue durante mucho tiempo una experiencia colectiva.
                  Las salas formaban parte del paisaje cotidiano: estaban
                  presentes en las calles, en las conversaciones y en la
                  identidad de los barrios.
                </p>

                <p>
                  Recuperar su memoria significa también recuperar una parte
                  de nuestra historia social. Significa reconocer los espacios
                  que compartimos y las experiencias que nos unen a través del
                  tiempo.
                </p>

                <div className="relative my-10 overflow-hidden bg-[#F2EDE2] p-8 md:p-12">
                  <span className="absolute right-5 top-0 font-serif text-[130px] leading-none text-[#500606]/10">
                    ”
                  </span>

                  <p className="relative z-10 font-serif text-2xl italic leading-relaxed text-[#500606] md:text-3xl">
                    «Revivir el barrio a través del cine es volver a encontrarnos
                    con los lugares, las historias y las personas que forman
                    parte de nuestra memoria.»
                  </p>

                  <div className="relative z-10 mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                    <span className="h-px w-8 bg-[#805603]" />
                    Cine 4:3
                  </div>
                </div>

                <p>
                  Por eso apostamos por investigar, documentar y compartir.
                  Queremos que la memoria de los antiguos cines no quede
                  limitada a los recuerdos individuales, sino que pueda
                  convertirse en un patrimonio común.
                </p>

                <p>
                  También creemos en la capacidad del cine para transformar
                  los espacios cotidianos en lugares de encuentro. Una
                  proyección puede recuperar una plaza, activar una calle y
                  generar nuevas relaciones entre vecinos.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRES EJES */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
              Nuestra forma de trabajar
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
              Tres caminos,
              <br />
              <span className="italic">una misma memoria.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <article className="flex flex-col border border-[#E7D9C9] bg-[#F8F3E8] p-7 transition-shadow hover:shadow-md md:p-8">
              <div className="mb-9 flex items-center justify-between">
                <span className="font-serif text-5xl text-[#500606]/40">01</span>
                <Archive size={25} className="text-[#805603]" />
              </div>

              <h3 className="font-serif text-2xl text-[#500606]">
                Investigar y conservar
              </h3>

              <p className="mt-5 flex-1 text-sm leading-7 text-[#564240]">
                Investigar la historia de los antiguos cines, localizar sus
                espacios y recopilar fotografías, documentos, carteles y
                testimonios que permitan reconstruir su pasado.
              </p>

              <Link
                href="/cines-con-historia"
                className="mt-8 flex items-center justify-between border-t border-[#E7D9C9] pt-5 text-[10px] font-semibold uppercase tracking-widest text-[#500606] hover:text-[#805603]"
              >
                Explorar los cines
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="flex flex-col border border-[#E7D9C9] bg-[#F8F3E8] p-7 transition-shadow hover:shadow-md md:p-8">
              <div className="mb-9 flex items-center justify-between">
                <span className="font-serif text-5xl text-[#500606]/40">02</span>
                <MapPin size={25} className="text-[#805603]" />
              </div>

              <h3 className="font-serif text-2xl text-[#500606]">
                Activar los espacios
              </h3>

              <p className="mt-5 flex-1 text-sm leading-7 text-[#564240]">
                Promover el encuentro entre cine y espacio público mediante
                actividades y proyecciones que acerquen la cultura a las
                calles, plazas y barrios.
              </p>

              <Link
                href="/servicios"
                className="mt-8 flex items-center justify-between border-t border-[#E7D9C9] pt-5 text-[10px] font-semibold uppercase tracking-widest text-[#500606] hover:text-[#805603]"
              >
                Conocer los servicios
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="flex flex-col border border-[#E7D9C9] bg-[#F8F3E8] p-7 transition-shadow hover:shadow-md md:p-8">
              <div className="mb-9 flex items-center justify-between">
                <span className="font-serif text-5xl text-[#500606]/40">03</span>
                <Lightbulb size={25} className="text-[#805603]" />
              </div>

              <h3 className="font-serif text-2xl text-[#500606]">
                Compartir y aprender
              </h3>

              <p className="mt-5 flex-1 text-sm leading-7 text-[#564240]">
                Crear oportunidades para compartir recuerdos, acercarse a la
                historia del cine y transmitir conocimientos sobre su
                patrimonio cultural y técnico.
              </p>

              <Link
                href="/archivo-abierto"
                className="mt-8 flex items-center justify-between border-t border-[#E7D9C9] pt-5 text-[10px] font-semibold uppercase tracking-widest text-[#500606] hover:text-[#805603]"
              >
                Compartir un recuerdo
                <ArrowRight size={17} />
              </Link>
            </article>

          </div>
        </div>
      </section>

      {/* LLAMAMIENTO AL ARCHIVO */}
      <section className="px-6 py-10 md:px-12 md:py-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#500606] px-7 py-14 text-white md:px-14 md:py-20">

          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#805603]/20 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">

            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-3 text-[#F6BD67]">
                <Heart size={19} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Archivo abierto · Memoria colectiva
                </span>
              </div>

              <h2 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
                ¿Guardas algún recuerdo de los antiguos cines de tu barrio?
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
                Una fotografía, una entrada, un programa de mano o una historia
                personal pueden ayudarnos a reconstruir la memoria de aquellos
                espacios. Nos gustaría conocerla.
              </p>
            </div>

            <div className="lg:col-span-4">
              <Link
                href="/archivo-abierto"
                className="group flex w-full items-center justify-between bg-[#FEF9EE] px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#500606] transition-colors hover:bg-[#F2EDE2]"
              >
                Compartir mi recuerdo
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO */}
      <section id="contacto" className="bg-[#F2EDE2] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-12">

            {/* INTRODUCCIÓN */}
            <div className="lg:col-span-4">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#805603]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
                  Estamos aquí
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
                Hablemos de
                <br />
                <span className="italic">cine y memoria.</span>
              </h2>

              <p className="mt-7 text-sm leading-7 text-[#564240]">
                ¿Quieres conocer mejor el proyecto, proponer una colaboración,
                compartir una idea o preguntarnos algo? Nos encantará leerte.
              </p>

              <div className="mt-10 space-y-5 border-t border-[#D9CBB9] pt-7">

                <div className="flex items-start gap-4">
                  <Mail size={19} className="mt-1 shrink-0 text-[#805603]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#805603]">
                      Correo electrónico
                    </p>
                    <p className="mt-1 text-sm text-[#564240]">
                      Escríbenos a través del formulario.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle size={19} className="mt-1 shrink-0 text-[#805603]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#805603]">
                      Colaboraciones
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#564240]">
                      Estamos abiertos a propuestas relacionadas con la
                      memoria cinematográfica y la cultura de barrio.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* FORMULARIO */}
            <div className="lg:col-span-8">

              {submitted ? (
                <div className="flex min-h-[430px] flex-col items-center justify-center border border-[#E7D9C9] bg-white px-7 py-14 text-center">

                  <CheckCircle2 size={48} className="text-[#500606]" />

                  <h3 className="mt-7 font-serif text-3xl text-[#500606]">
                    Gracias por escribirnos.
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[#564240]">
                    Mensaje registrado con éxito. Nos pondremos en contacto contigo lo antes posible.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-8 border border-[#500606] px-7 py-4 text-[10px] font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:bg-[#500606] hover:text-white"
                  >
                    Enviar otro mensaje
                  </button>

                </div>
              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="space-y-7 border border-[#E7D9C9] bg-[#FEF9EE] p-6 md:p-10"
                >

                  <div className="mb-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
                      Formulario de contacto
                    </p>

                    <h3 className="mt-3 font-serif text-2xl text-[#500606] md:text-3xl #contacto">
                      Cuéntanos qué tienes en mente.
                    </h3>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-3 block text-xs font-medium text-[#2A2420]"
                      >
                        Nombre
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Tu nombre"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-3 block text-xs font-medium text-[#2A2420]"
                      >
                        Correo electrónico
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="tu@email.com"
                        className="form-input"
                      />
                    </div>

                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-3 block text-xs font-medium text-[#2A2420]"
                    >
                      Asunto
                    </label>

                    <select
                      id="contact-subject"
                      required
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      className="form-input"
                    >
                      <option value="" disabled>
                        Selecciona un asunto
                      </option>
                      <option value="Informacion sobre el proyecto">
                        Información sobre el proyecto
                      </option>
                      <option value="Propuesta de colaboracion">
                        Propuesta de colaboración
                      </option>
                      <option value="Actividades y proyecciones">
                        Actividades y proyecciones
                      </option>
                      <option value="Memoria cinematografica">
                        Memoria cinematográfica
                      </option>
                      <option value="Otro asunto">
                        Otro asunto
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-3 block text-xs font-medium text-[#2A2420]"
                    >
                      Tu mensaje
                    </label>

                    <textarea
                      id="contact-message"
                      required
                      rows={7}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Escribe aquí tu mensaje..."
                      className="form-input"
                    />
                  </div>

                  <div className="border-t border-[#E7D9C9] pt-6">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 h-4 w-4 accent-[#500606]"
                      />

                      <span className="text-xs leading-6 text-[#564240]">
                        He leído y acepto la política de privacidad y el
                        tratamiento de mis datos para gestionar esta consulta.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="group mt-8 flex w-full items-center justify-between bg-[#500606] px-7 py-5 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6E1D19] sm:w-auto sm:min-w-[260px]"
                    >
                      Enviar mensaje
                      <Send
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>

                    <p className="mt-4 text-[10px] leading-5 text-[#89726F]">
                      El formulario es una versión visual de prueba y todavía
                      no envía los datos a ningún servidor.
                    </p>
                  </div>

                </form>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section className="px-6 py-20 text-center md:px-12 md:py-28">
        <div className="mx-auto max-w-4xl">
          <Clapperboard
            size={30}
            strokeWidth={1.2}
            className="mx-auto mb-7 text-[#805603]"
          />

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#805603]">
            Cine 4:3
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#500606] md:text-6xl">
            El cine vuelve a la calle.
            <br />
            <span className="italic">La memoria vuelve al barrio.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#564240]">
            Porque recuperar la historia de nuestros cines también es una
            forma de recuperar la historia de quienes los hicieron posibles.
          </p>
        </div>
      </section>

    </main>
  );
}