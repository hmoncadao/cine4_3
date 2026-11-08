
import Link from "next/link";
import {
  Disc3,
  Landmark,
  Film,
  Star,
  Mail,
  ArrowRight,
} from "lucide-react";

const collaborators = [
  {
    image: "/images/ugr.png",
    title: "Universidad de Granada",
  },
  {
    image: "/images/facultad-ccee.svg",
    title: "Facultad colaboradora",
    description: "Facultad de Ciencias Económicas y Empresariales",
  },
  {
    image: "/images/granada-2031.svg",
    title: "Candidata a la Capital Europea de la Cultura 2031",
    description: "Apoyo a la cultura y al espacio público",
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#F8F3E8] text-[#1D1C15]">

{/* INSTITUCIONES VINCULADAS AL PROYECTO */}
<div className="border-b border-[#E7E2D7] bg-[#F2EDE2]">
  <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:px-10">

    <h2 className="shrink-0 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#805603]">
      Instituciones vinculadas al proyecto
    </h2>

    <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
      {collaborators.map((item) => {
        const isFeatured =
          item.image.includes("ugr") ||
          item.image.includes("granada-2031");

        return (
          <div
            key={item.title}
            className="flex min-h-[100px] items-center gap-4 rounded bg-[#FEF9EE] p-3 shadow-[0_1px_4px_rgba(0,0,0,0.02)]"
          >
            <div
              className={`flex shrink-0 items-center justify-center ${
                isFeatured ? "h-16 w-24" : "h-12 w-16"
              }`}
            >
              <img
                src={item.image}
                alt={`Logo de ${item.title}`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="font-sans text-xs font-semibold leading-tight text-[#1D1C15]">
                {item.title}
              </p>

              {item.description && (
                <p className="mt-1 font-sans text-[10px] leading-snug text-[#564240]">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>

  </div>
</div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* IDENTIDAD DEL PROYECTO */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="Volver al inicio"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <img
                  src="/images/logo.svg"
                  alt="Logo de Cine 4:3"
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="font-serif text-lg text-[#500606]">
                Ama tu 
              </span>
            </Link>

            <p className="max-w-md font-sans text-sm leading-7 text-[#564240]">
              Iniciativa cultural dedicada a recuperar la memoria de los
              antiguos cines de barrio y a promover el encuentro colectivo
              a través del cine y la cultura.
            </p>

            <span className="pt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#805603]">
              Revivir el barrio a través del cine
            </span>
          </div>

          {/* CONTACTO */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D1C15]">
              Canales de contacto
            </h3>

            <Link
              href="/contacto"
              className="group flex items-center justify-between gap-3 rounded bg-[#FEF9EE] p-4 transition-colors hover:bg-[#EDE8DD]"
            >
              <span className="flex items-center gap-3">
                <Mail size={18} className="text-[#6E1D19]" />

                <span className="font-sans text-sm text-[#1D1C15]">
                  Escríbenos
                </span>
              </span>

              <ArrowRight
                size={17}
                className="text-[#564240] transition-transform group-hover:translate-x-1 group-hover:text-[#6E1D19]"
              />
            </Link>

            <p className="font-sans text-xs leading-6 text-[#564240]">
              Para colaboraciones, propuestas de proyección, recuperación de
              archivos y consultas sobre el proyecto.
            </p>
          </div>

          {/* NAVEGACIÓN */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D1C15]">
              Explora el proyecto
            </h3>

            <div className="flex flex-col gap-2">
              <Link
                href="/quienes-somos"
                className="font-sans text-sm text-[#564240] transition-colors hover:text-[#6E1D19]"
              >
                Quiénes somos
              </Link>

              <Link
                href="/cartelera"
                className="font-sans text-sm text-[#564240] transition-colors hover:text-[#6E1D19]"
              >
                Cartelera
              </Link>

              <Link
                href="/cines-con-historia"
                className="font-sans text-sm text-[#564240] transition-colors hover:text-[#6E1D19]"
              >
                Cines con historia
              </Link>

              <Link
                href="/servicios"
                className="font-sans text-sm text-[#564240] transition-colors hover:text-[#6E1D19]"
              >
                Servicios
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* FRANJA INFERIOR */}
      <div className="border-t border-[#DCC0BD] bg-[#E7E2D7]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-4 sm:px-6 md:flex-row lg:px-10">

          <p className="font-sans text-[10px] text-[#564240]">
            © {new Date().getFullYear()} El Cine Vuelve a la Calle. Todos los
            derechos reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 font-sans text-[10px] text-[#564240]">
            <Link
              href="/aviso-legal"
              className="transition-colors hover:text-[#500606]"
            >
              Aviso legal
            </Link>

            <span className="text-[#805603]">•</span>

            <Link
              href="/politica-de-privacidad"
              className="transition-colors hover:text-[#500606]"
            >
              Política de privacidad
            </Link>

            <span className="text-[#805603]">•</span>

            <Link
              href="/contacto"
              className="transition-colors hover:text-[#500606]"
            >
              Contacto
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}
