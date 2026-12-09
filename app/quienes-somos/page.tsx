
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
                Cine 4:3 nace de una idea: recuperar la memoria de los antiguos cines y devolver la cultura y el cine a nuestros barrios, 
                llevándolos a esos espacios y poder reunir a todo tipo de público. 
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
                  href="/compartir-recuerdos"
                  className="inline-flex items-center gap-3 border border-[#D9CBB9] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#500606] transition-colors hover:border-[#500606]"
                >
                  Compartir un recuerdo
                </Link>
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
              Somos un equipo formado por alumnos de Turismo y Finanzas y Contabilidad. Tras ver la falta de cines de barrio, 
              y la gran aportación que haría a nuestra sociedad, nos reunimos para solucionar el aislamiento social 
              y ofrecer actividades para que todo tipo de edades pueda reunirse
            </p>
          </div>

        {/* TARJETAS DEL EQUIPO */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {/* INTEGRANTE 01 */}
        <article className="group flex min-h-[210px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-7">
          <div className="mb-3 flex items-start justify-between">
            <span className="font-serif text-4xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
              01
            </span>
            <span className="h-8 w-8 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
          </div>
          <div className="mt-auto">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Estudiante del Grado en Finanzas y Contabilidad
            </span>
            <h3 className="mt-2 font-serif text-xl text-[#500606]">
              Natalia Moncada Ocaña
            </h3>
          </div>
        </article>

        {/* INTEGRANTE 02 */}
        <article className="group flex min-h-[210px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-7">
          <div className="mb-3 flex items-start justify-between">
            <span className="font-serif text-4xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
              02
            </span>
            <span className="h-8 w-8 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
          </div>
          <div className="mt-auto">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Estudiante del Grado en Turismo
            </span>
            <h3 className="mt-2 font-serif text-xl text-[#500606]">
              Ángel Romero Capitán 
            </h3>
          </div>
        </article>

        {/* INTEGRANTE 03 */}
        <article className="group flex min-h-[210px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-7">
          <div className="mb-3 flex items-start justify-between">
            <span className="font-serif text-4xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
              03
            </span>
            <span className="h-8 w-8 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
          </div>
          <div className="mt-auto">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Estudiante del Grado en Finanzas y Contabilidad
            </span>
            <h3 className="mt-2 font-serif text-xl text-[#500606]">
              Isaac Sánchez Cañadas
            </h3>
          </div>
        </article>

        {/* INTEGRANTE 04 */}
        <article className="group flex min-h-[210px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-7">
          <div className="mb-3 flex items-start justify-between">
            <span className="font-serif text-4xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
              04
            </span>
            <span className="h-8 w-8 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
          </div>
          <div className="mt-auto">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Estudiante del Grado en Turismo
            </span>
            <h3 className="mt-2 font-serif text-xl text-[#500606]">
              Yeray Sierra Guerrero
            </h3>
          </div>
        </article>

        {/* INTEGRANTE 05 */}
        <article className="group flex min-h-[210px] flex-col border border-[#E4D9C8] bg-[#FEF9EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#805603] md:p-7">
          <div className="mb-3 flex items-start justify-between">
            <span className="font-serif text-4xl italic text-[#DCCFBE] transition-colors group-hover:text-[#805603]">
              05
            </span>
            <span className="h-8 w-8 rounded-full border border-[#DCCFBE] transition-colors group-hover:border-[#805603]" />
          </div>
          <div className="mt-auto">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Estudiante del Grado en Turismo
            </span>
            <h3 className="mt-2 font-serif text-xl text-[#500606]">
              Karla Sierra Santamaria
            </h3>
          </div>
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
                href="/compartir-recuerdos"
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
                      Cuéntanos tu propuesta. 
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

            {/* CONTACTO POR REDES SOCIALES Y CORREO */}
      <section className="bg-[#FEF9EE] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#805603]">
              Seguimos en contacto
            </span>
            <h2 className="mt-4 font-serif text-4xl text-[#500606] md:text-5xl">
              También puedes encontrarnos aquí.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* REDES SOCIALES */}
            <div className="flex flex-col justify-between border border-[#E4D9C8] bg-[#F2EDE2] p-7 md:p-10">
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#500606] text-[#FEF9EE]">
                  <MessageCircle size={22} />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Contacto por redes sociales
                </span>

                <h3 className="mt-3 font-serif text-3xl text-[#500606]">
                  Síguenos en Instagram.
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#564240]">
                  Descubre nuestras novedades, actividades y propuestas.
                  Nos encantará mantener el contacto contigo.
                </p>
              </div>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#500606] pb-2 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:text-[#805603] hover:border-[#805603]"
              >
                cine4tercios
                <ArrowRight size={16} />
              </a>
            </div>

            {/* CORREO ELECTRÓNICO */}
            <div className="flex flex-col justify-between border border-[#E4D9C8] bg-[#F2EDE2] p-7 md:p-10">
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#500606] text-[#FEF9EE]">
                  <Mail size={22} />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                  Contacto por correo
                </span>

                <h3 className="mt-3 font-serif text-3xl text-[#500606]">
                  Escríbenos directamente.
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#564240]">
                  ¿Tienes alguna pregunta, propuesta o idea para colaborar?
                  Puedes ponerte en contacto con nosotros por email.
                </p>
              </div>

              <a
                href="mailto:cinecuatrotercios@gmail.com"
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#500606] pb-2 text-xs font-semibold uppercase tracking-widest text-[#500606] transition-colors hover:text-[#805603] hover:border-[#805603]"
              >
                cinecuatrotercios@gmail.com
                <ArrowRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}