
import Link from "next/link";
import {
  ArrowRight,
  Film,
  MapPin,
  BookOpen,
  Users,
  Camera,
  Clapperboard,
  HeartHandshake,
  Mail,
  History,
} from "lucide-react";

const projectAreas = [
  {
    number: "01",
    icon: History,
    title: "Memoria de nuestros cines",
    description:
      "Recuperamos la historia de las salas que formaron parte de la vida de nuestros barrios: sus edificios, sus historias y los recuerdos de quienes las frecuentaron.",
    link: "/cines-con-historia",
    linkText: "Explorar los cines",
  },
  {
    number: "02",
    icon: Film,
    title: "El cine vuelve a los barrios",
    description:
      "Acercamos el cine a los espacios públicos mediante proyecciones y actividades culturales que convierten las plazas en lugares de encuentro.",
    link: "/cartelera",
    linkText: "Descubrir la cartelera",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Cultura para compartir",
    description:
      "Impulsamos propuestas educativas y culturales para acercar la historia del cine a diferentes generaciones y colectivos.",
    link: "/servicios",
    linkText: "Conocer los servicios",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#FEF9EE] text-[#1D1C15]">

      {/* HERO */}
      <section className="relative px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Texto principal */}
          <div className="z-10 lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E7DCC7] bg-[#F8F3E8] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#805603]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#805603] sm:text-xs">
                Memoria · Cultura · Comunidad
              </span>
            </div>

            {/* IDENTIDAD Y TITULAR */}
            <div className="mb-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">

              {/* LOGO */}
              <div className="flex shrink-0 items-center justify-center border-r border-[#DCCFC0] pr-5 sm:pr-7">
                <img
                  src="/images/logo.svg"
                  alt="Cine 4:3"
                  className="h-auto w-[105px] object-contain sm:w-[125px] lg:w-[145px]"
                />
              </div>

              {/* TITULAR */}
              <h1 className="max-w-4xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#500606] sm:text-6xl lg:text-7xl xl:text-[82px]">
                El cine vuelve
                <br />
                <span className="italic text-[#2A2420]">
                  a los barrios.
                </span>
              </h1>

            </div>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#564240] sm:text-lg">
              Los cines de barrio de Granada desaparecieron, transformándose en supermercados o garajes y provocando la pérdida de espacios de encuentro. 
              Existe una urgencia por acabar con el aislamiento social y la soledad de la tercera edad. Nuestra intención es hacer que vuelvan, devolver 
              la vida a los barrios con el cine buscando la reunión del vecindario y llenar de cultura las calles. 

            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quienes-somos"
                className="inline-flex items-center justify-center gap-3 rounded bg-[#500606] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FEF9EE] transition-colors hover:bg-[#2A2420]"
              >
                Conoce el proyecto
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/cines-con-historia"
                className="inline-flex items-center justify-center gap-3 rounded border border-[#DCCFC0] bg-[#F8F3E8] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#500606] transition-colors hover:bg-[#EDE8DD]"
              >
                Explora los antiguos cines
                <BookOpen size={17} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#E7E2D7] pt-6">
              <div className="flex items-center gap-2 text-xs text-[#564240]">
                <Film size={18} className="text-[#805603]" />
                <span>Patrimonio cinematográfico</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#564240]">
                <Users size={18} className="text-[#805603]" />
                <span>Participación ciudadana</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#564240]">
                <MapPin size={18} className="text-[#805603]" />
                <span>Memoria de los barrios</span>
              </div>
            </div>
          </div>

          {/* Imagen principal */}
          <div className="relative lg:col-span-5">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#DCCFC0] sm:-right-8 sm:-top-8" />

            <div className="group relative overflow-hidden rounded-lg border-[8px] border-[#F2EDE2] bg-[#EDE8DD] shadow-xl">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/portada-cine.png"
                  alt="Proyección cinematográfica al aire libre"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1C15]/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6BD67]">
                  Nuestra razón de ser
                </span>

                <h2 className="mt-2 max-w-sm font-serif text-3xl leading-tight text-[#FEF9EE] sm:text-4xl">
                  Las historias también viven en las calles.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 hidden rounded bg-[#500606] px-5 py-4 text-[#FEF9EE] shadow-lg sm:block">
              <p className="font-serif text-xl italic">
                Cine para recordar.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#F6BD67]">
                Cine para compartir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTACIÓN */}
      <section
        id="proyecto"
        className="border-y border-[#E7E2D7] bg-[#F2EDE2] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Una iniciativa cultural
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">
              Cada barrio tiene una historia que merece ser contada.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-8 text-[#564240]">
              Cada barrio tuvo su cine y una historia detrás de ellos.
              Hemos preguntado a vecinos su experiencia en los antiguos cines de barrio, 
              sus testimonios nostálgicos no dejan indiferente a nadie. 
            </p>

            <p className="mt-5 text-base leading-8 text-[#564240]">
              Cine 4:3 nace con la voluntad de
              recuperar esa memoria cinematográfica y acercarla a
              nuevas generaciones, conectando patrimonio, cultura y
              participación ciudadana.
            </p>

            <Link
              href="/quienes-somos"
              className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#500606] transition-colors hover:text-[#805603]"
            >
              Más sobre nosotros
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ÁREAS DEL PROYECTO */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Qué hacemos
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">
              La memoria del cine, de nuevo en movimiento.
            </h2>

            <p className="mt-5 text-base leading-7 text-[#564240]">
              Trabajamos en diferentes líneas para mantener vivo el
              patrimonio cinematográfico y convertirlo en una
              experiencia cultural abierta y compartida.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projectAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="group flex flex-col rounded-lg border border-[#E7E2D7] bg-[#F8F3E8] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#DCC0BD] hover:shadow-lg sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-4xl text-[#DCC0BD]">
                      {area.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDE8DD] text-[#6E1D19] transition-colors group-hover:bg-[#500606] group-hover:text-[#FEF9EE]">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-[#500606]">
                    {area.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#564240]">
                    {area.description}
                  </p>

                  <Link
                    href={area.link}
                    className="mt-8 inline-flex items-center gap-2 border-t border-[#E7E2D7] pt-5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#500606] transition-colors hover:text-[#805603]"
                  >
                    {area.linkText}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CINES CON HISTORIA */}
      <section className="bg-[#F2EDE2] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src="/images/aliatar.webp"
              alt="Fachada del Cine Aliatar"
              className="aspect-[4/3] w-full -translate-y-10 object-cover"
            />

            <div className="absolute bottom-4 left-4 rounded bg-[#FEF9EE]/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#500606]">
              CINE ALIATAR | Fotografía extraída del archivo de {" "}
              <a
                href="https://www.granadahoy.com/granada/historias-Granada-cines-ciudad_0_1540346280.html#goog_rewarded"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#805603] transition-colors"
              >
                Granada Hoy
              </a>
            </div>
          </div>

          <div className="lg:pl-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
              Cines con historia
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">
              Detrás de cada fachada, una memoria.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#564240]">
              Queremos documentar los antiguos espacios
              cinematográficos, conocer su historia y conservar los
              recuerdos de las personas que los hicieron especiales.
            </p>

            <p className="mt-4 text-base leading-8 text-[#564240]">
              Un recorrido por la memoria de nuestras salas y por
              aquellos lugares que todavía forman parte de la identidad
              de nuestros barrios.
            </p>

            <Link
              href="/cines-con-historia"
              className="mt-8 inline-flex items-center gap-3 rounded bg-[#500606] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FEF9EE] transition-colors hover:bg-[#2A2420]"
            >
              Explorar los cines
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* PARTICIPA */}


{/* PARTICIPA */}
<section
  id="participa"
  className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
>
  <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-12 lg:gap-12">

    {/* TITULAR Y DETALLES */}
    <div className="lg:col-span-7">
      <h2 className="max-w-2xl font-serif text-4xl leading-[1.15] text-[#500606] sm:text-5xl lg:text-6xl">
        ¿Conservas recuerdos
        <span className="block italic text-[#2A2420]">
          de los antiguos cines?
        </span>
      </h2>

      {/* ELEMENTOS VISUALES */}
      <div className="mt-12 grid max-w-lg grid-cols-3 border-y border-[#E2D8C9] py-6">

        <div className="flex flex-col items-center gap-3 border-r border-[#E2D8C9] px-2 text-center">
          <Camera size={25} strokeWidth={1.3} className="text-[#805603]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#564240]">
            Fotografías
          </span>
        </div>

        <div className="flex flex-col items-center gap-3 border-r border-[#E2D8C9] px-2 text-center">
          <Film size={25} strokeWidth={1.3} className="text-[#805603]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#564240]">
            Entradas
          </span>
        </div>

        <div className="flex flex-col items-center gap-3 px-2 text-center">
          <BookOpen size={25} strokeWidth={1.3} className="text-[#805603]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#564240]">
            Programas
          </span>
        </div>

      </div>
    </div>

    {/* TARJETA */}
    <div className="lg:col-span-5">
      <div className="relative overflow-hidden rounded-sm border border-[#4B4038] bg-[#2A2420] p-8 text-[#FEF9EE] shadow-lg sm:p-10">

        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#F6BD67]/20" />
        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-[#F6BD67]/15" />

        <div className="relative z-10">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#F6BD67]/30 bg-[#500606] text-[#F6BD67]">
            <Camera size={25} strokeWidth={1.4} />
          </div>

          <h3 className="font-serif text-3xl leading-tight">
            Tu recuerdo también forma parte de la historia.
          </h3>

          <p className="mt-4 text-sm leading-7 text-[#E7E2D7]">
            Ponte en contacto con nosotros y cuéntanos qué
            conservas o qué recuerdas.
          </p>

          <Link
            href="/compartir-recuerdos"
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-sm bg-[#F6BD67] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#2A2420] transition-colors hover:bg-[#FEF9EE]"
          >
            Compartir un recuerdo
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>

  </div>
</section>



      {/* CONTACTO FINAL */}
      <section className="bg-[#500606] px-5 py-16 text-center text-[#FEF9EE] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#F6BD67]/40 text-[#F6BD67]">
            <HeartHandshake size={27} strokeWidth={1.5} />
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6BD67]">
            El cine es memoria compartida
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
            ¿Te gustaría formar parte de esta historia?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#F2EDE2]">
            Estamos abiertos a escuchar propuestas, recuperar
            recuerdos y crear nuevas experiencias culturales.
            Nos encantará saber de ti.
          </p>

          <Link
            href="/contacto"
            className="mt-8 inline-flex items-center gap-3 rounded bg-[#F6BD67] px-8 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-[#2A2420] transition-colors hover:bg-[#FEF9EE]"
          >
            <Mail size={17} />
            Contactar con el proyecto
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
