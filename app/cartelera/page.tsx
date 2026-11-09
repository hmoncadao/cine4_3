
import Image from "next/image";

const movies = [
  {
    title: "7 vírgenes",
    year: "2005",
    country: "España",
    duration: "86 min",
    image: "/images/peliculas/7-virgenes.jpeg",
  },
  {
    title: "La vida de Pi",
    year: "2012",
    country: "España",
    duration: "127 min",
    image: "/images/peliculas/la-vida-de-pi.webp",
  },
  {
    title: "Durante la tormenta",
    year: "2018",
    country: "España",
    duration: "128 min",
    image: "/images/peliculas/durante-la-tormenta.jpeg",
  },
  {
    title: "La vida es bella",
    year: "1997",
    country: "Italia",
    duration: "117 min",
    image: "/images/peliculas/la-vida-es-bella.jpg",
  },
  {
    title: "Klaus",
    year: "2019",
    country: "España",
    duration: "93 min",
    image: "/images/peliculas/klaus.jpeg",
  },
 {
    title: "La ciudad no es para mi",
    year: "1966",
    country: "España",
    duration: "96 min",
    image: "/images/peliculas/la-ciudad-no-es-para-mi.jpeg",
  },
    {
    title: "Los renglones torcidos de Dios",
    year: "2022",
    country: "España",
    duration: "96 min",
    image: "/images/peliculas/los-renglones-torcidos-de-dios.jpg",
  },

  {
    title: "La La Land",
    year: "2016",
    country: "Estados Unidos",
    duration: "128 min",
    image: "/images/peliculas/la-la-land.jpg",
  },
  {
    title: "Las aventuras de Tadeo Jones",
    year: "2012",
    country: "España",
    duration: "92 min",
    image: "/images/peliculas/tadeo-jones.tiff",
  },
  {
    title: "Tadeo Jones 2: El secreto del rey Midas",
    year: "2017",
    country: "España",
    duration: "81 min",
    image: "/images/peliculas/tadeo-jones-2.jpg",
  },
  {
    title: "El padrino",
    year: "1972",
    country: "Estados Unidos",
    duration: "175 min",
    image: "/images/peliculas/el-padrino.jpg",
  },
  {
    title: "Parásitos",
    year: "2019",
    country: "Corea del Sur",
    duration: "132 min",
    image: "/images/peliculas/parasitos.webp",
  },

    {
    title: "El gran showman",
    year: "2017",
    country: "Estados Unidos",
    duration: "105 min",
    image: "/images/peliculas/el-gran-showman.jpg",
  },
  {
    title: "Buscando a Nemo",
    year: "2003",
    country: "Estados Unidos",
    duration: "100 min",
    image: "/images/peliculas/buscando-a-nemo.jpg",
  },
  {
    title: "300",
    year: "2006",
    country: "Estados Unidos",
    duration: "117 min",
    image: "/images/peliculas/300.jpeg",
  },
  {
    title: "Érase una vez en... Hollywood",
    year: "2019",
    country: "Estados Unidos",
    duration: "161 min",
    image: "/images/peliculas/erase-una-vez-en-hollywood.avif",
  },
  {
    title: "Interstellar",
    year: "2014",
    country: "Estados Unidos / Reino Unido",
    duration: "169 min",
    image: "/images/peliculas/interstellar.jpeg",
  },
{
    title: "El show de Truman",
    year: "1998",
    country: "Estados Unidos",
    duration: "103 min",
    image: "/images/peliculas/el-show-de-truman.jpg",
  },
  {
    title: "Los juegos del hambre",
    year: "2012",
    country: "Estados Unidos",
    duration: "142 min",
    image: "/images/peliculas/los-juegos-del-hambre.jpg",
  },
  {
    title: "El club de la lucha",
    year: "1999",
    country: "Estados Unidos",
    duration: "139 min",
    image: "/images/peliculas/el-club-de-la-lucha.jpeg",
  },
];

export default function CarteleraPage() {
  return (
    <main className="bg-[#FEF9EE] text-[#2A2420]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E7DED0]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#805603]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#805603]">
              Cine 4:3 · Programación cinematográfica
            </p>
          </div>

          <div className="grid items-end gap-10 md:grid-cols-[1.4fr_0.6fr]">

            <div>
              <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight text-[#500606] md:text-7xl lg:text-8xl">
                El cine vuelve
                <br />
                a la <span className="italic">pantalla.</span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-[#564240] md:text-lg">
                Una selección de películas para reencontrarnos con las
                historias, los espacios y la experiencia compartida de
                disfrutar del cine.
              </p>
            </div>

            <div className="border-l border-[#DCCFBE] pl-6 md:mb-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#805603]">
                Nuestra propuesta
              </p>

              <p className="mt-4 font-serif text-2xl leading-snug text-[#500606]">
                Recuperar la magia de ver una película juntos.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">

        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#805603]">
              Nuestra selección
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#500606] md:text-5xl">
              Historias que
              <br />
              merecen volver.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-[#564240] md:justify-self-end">
            Este espacio reúne películas que forman parte de la historia
            del cine. Una selección abierta que irá creciendo con nuevas
            propuestas, ciclos y encuentros cinematográficos.
          </p>

        </div>
      </section>

      {/* CARTELERA */}
      <section className="bg-[#F2EDE2] py-16 md:py-24">

        <div className="mx-auto max-w-7xl px-6 md:px-12">

          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-[#DCCFBE] pb-6 md:flex-row md:items-end">

            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#805603]">
                Archivo cinematográfico
              </p>

              <h2 className="font-serif text-3xl text-[#500606] md:text-4xl">
                Películas destacadas
              </h2>
            </div>

            <p className="max-w-xs text-xs leading-6 text-[#564240]">
              Una selección de películas de diferentes épocas y
              cinematografías.
            </p>

          </div>

          {/* TARJETAS DE PELÍCULAS */}
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">

            {movies.map((movie) => (

              <article
                key={movie.title}
                className="group"
              >

                {/* FOTOGRAFÍA */}
                <div className="relative mb-5 aspect-[2/3] overflow-hidden bg-[#E7DED0]">

                  <Image
                    src={movie.image}
                    alt={`Cartel de ${movie.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 bg-[#500606] px-3 py-2">
                    <span className="text-[10px] font-semibold tracking-widest text-[#FEF9EE]">
                      {movie.year}
                    </span>
                  </div>

                </div>

                {/* INFORMACIÓN */}
                <div>

                  <h3 className="font-serif text-2xl leading-tight text-[#500606]">
                    {movie.title}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-[#DCCFBE] pt-4">

                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#805603]">
                      {movie.country}
                    </span>

                    <span className="text-xs text-[#564240]">
                      {movie.duration}
                    </span>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>
      </section>

      {/* CIERRE */}
      <section className="bg-[#FEF9EE] px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-4xl text-center">

          <span className="mx-auto mb-8 block h-px w-12 bg-[#805603]" />

          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#805603]">
            Cine 4:3
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#500606] md:text-6xl">
            El cine no solo se ve.
            <br />
            <span className="italic">Se comparte.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[#564240]">
            Queremos que las salas vuelvan a ser lugares de encuentro,
            memoria y cultura. Porque cada película puede convertirse
            en una historia compartida.
          </p>

        </div>

      </section>

    </main>
  );
}
