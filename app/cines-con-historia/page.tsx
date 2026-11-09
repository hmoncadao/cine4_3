
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    MapPin,
    History,
    Layers,
    Camera,
    Archive,
    BookOpen,
    Film,
    Heart,
    Search,
    Landmark,
    ChevronDown,
} from "lucide-react";

import dynamic from "next/dynamic";


type Cinema = {
    id: string;
    number: string;
    name: string;
    era: string;
    image: string;
    address: string;
    lat: number;
    lng: number;
    description: string;
    status: string;
    year: string;
    quote: string;
    position: {
        top: string;
        left: string;
    };
};


const CinemaMap = dynamic(
    () => import("../components/CinemaMap"),
    { ssr: false }
);


const cinemas: Cinema[] = [
{
    id: "aliatar",
    number: "01",
    name: "Cine Aliatar",
    era: "historico",
    image: "/images/aliatar.webp",
    address: "Granada",
    lat: 37.1768,
    lng: -3.5991,
    description:
    "Un espacio cinematográfico ligado a la memoria cultural y a la vida urbana de Granada.",
    status: "Ficha histórica en construcción",
    year: "Archivo",
    quote:
    "Cada cine guarda una historia. Cada barrio conserva una forma de recordar.",
    position: { top: "40%", left: "48%" },
},
{
    id: "astoria",
    number: "02",
    name: "Cine Astoria",
    era: "archivo",
    image: "/images/cine-historico.jpg",
    address: "Granada",
    lat: 37.1755,
    lng: -3.5975,
    description:
    "Un nombre que forma parte de la memoria cinematográfica que queremos investigar.",
    status: "Pendiente de documentación",
    year: "Archivo",
    quote:
    "Recuperar la memoria de las salas es recuperar una parte de la historia de la ciudad.",
    position: { top: "25%", left: "28%" },
},
];

export default function CinesConHistoriaPage() {
const [selectedCinema, setSelectedCinema] = useState(cinemas[0]);
const [filter, setFilter] = useState("todos");

const filteredCinemas =
filter === "todos"
    ? cinemas
    : cinemas.filter((cinema) => cinema.era === filter);

return (
<main className="bg-[#FEF9EE] text-[#2A2420]">

    {/* CABECERA EDITORIAL */}
    <section className="bg-[#F2EDE2] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
    <div className="mx-auto max-w-[1440px]">
        <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
        <History size={17} />
        Memoria cinematográfica de Granada
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl leading-tight text-[#500606] sm:text-5xl lg:text-6xl">
            Cines con historia
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#564240] sm:text-lg">
            Donde hoy encontramos calles, comercios y edificios, hubo
            salas de cine que reunieron a generaciones enteras.
            Exploramos la memoria de los antiguos cines de Granada
            para devolverles su lugar en la historia de nuestros barrios.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
            <a
                href="#mapa"
                className="inline-flex items-center gap-2 rounded bg-[#500606] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#FEF9EE] transition hover:bg-[#2A2420]"
            >
                Explorar el mapa
                <ArrowRight size={16} />
            </a>

            <a
                href="#archivo"
                className="inline-flex items-center gap-2 rounded border border-[#500606]/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#500606] transition hover:bg-[#FEF9EE]"
            >
                Consultar archivo
            </a>
            </div>
        </div>

        <div className="lg:col-span-4">
            <div className="grid grid-cols-3 gap-2">
            <div className="rounded bg-[#FEF9EE] p-4">
                <Archive className="mb-3 text-[#500606]" size={20} />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#564240]">
                Archivo
                </p>
                <p className="mt-1 text-xs text-[#805603]">En construcción</p>
            </div>

            <div className="rounded bg-[#FEF9EE] p-4">
                <MapPin className="mb-3 text-[#500606]" size={20} />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#564240]">
                Mapa
                </p>
                <p className="mt-1 text-xs text-[#805603]">Exploración</p>
            </div>

            <div className="rounded bg-[#FEF9EE] p-4">
                <Camera className="mb-3 text-[#500606]" size={20} />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#564240]">
                Memoria
                </p>
                <p className="mt-1 text-xs text-[#805603]">Compartida</p>
            </div>
            </div>
        </div>
        </div>
    </div>
    </section>

    {/* FRANJA DE ARCHIVO */}
    <div className="border-y border-[#500606]/10 bg-[#F8F3E8] px-5 py-3 sm:px-8 lg:px-12">
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#564240]">
        <span className="h-2 w-2 rounded-full bg-[#500606]" />
        Archivo cinematográfico · Granada
        </div>

        <span className="hidden text-[10px] uppercase tracking-widest text-[#805603] sm:block">
        Memoria · Patrimonio · Ciudad
        </span>
    </div>
    </div>

    {/* MAPA */}
    <section
    id="mapa"
    className="scroll-mt-24 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
    <div className="mx-auto max-w-[1440px]">
        <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#805603]">
            <Layers size={17} />
            Cartografía de la memoria
        </div>

        <h2 className="font-serif text-3xl text-[#500606] sm:text-4xl">
            El mapa de los cines
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-[#564240]">
            Un recorrido por los espacios cinematográficos de la ciudad.
            Selecciona un marcador para explorar su ficha.
        </p>
        </div>

        <div className="rounded-xl bg-[#F2EDE2] p-4 shadow-sm sm:p-6">
        {/* FILTROS */}
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-[#2A2420]">
            <Search size={17} className="text-[#805603]" />
            Explorar salas
            </div>

            <div className="flex flex-wrap gap-2">
            {[
                { id: "todos", label: "Todos" },
                { id: "historico", label: "Cines históricos" },
                { id: "archivo", label: "Archivo" },
            ].map((item) => (
                <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded px-4 py-2 text-[10px] font-semibold uppercase tracking-wider transition ${
                    filter === item.id
                    ? "bg-[#500606] text-[#FEF9EE]"
                    : "bg-[#FEF9EE] text-[#564240] hover:text-[#500606]"
                }`}
                >
                {item.label}
                </button>
            ))}
            </div>
        </div>

        <div className="grid min-h-[460px] gap-5 lg:grid-cols-12">
            {/* MAPA REAL DE GRANADA */}
            <div className="relative min-h-[380px] overflow-hidden rounded-lg lg:col-span-7">
                
            <CinemaMap
                cinemas={filteredCinemas}
                onSelect={(cinema) => {
                    const fullCinema = cinemas.find(
                        (item) => item.id === cinema.id
                    );

                    if (fullCinema) {
                        setSelectedCinema(fullCinema);
                    }
                }}
            />

            </div>

            {/* FICHA SELECCIONADA */}
            <div className="flex flex-col justify-between rounded-lg bg-[#FEF9EE] p-4 lg:col-span-5 sm:p-6">
            <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                <span className="rounded bg-[#F2EDE2] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#500606]">
                    Expediente {selectedCinema.number}
                </span>

                <span className="text-[10px] uppercase tracking-wider text-[#805603]">
                    {selectedCinema.year}
                </span>
                </div>

                <h3 className="font-serif text-3xl leading-tight text-[#500606]">
                {selectedCinema.name}
                </h3>

                <div className="mt-4 flex items-center gap-2 text-sm text-[#564240]">
                <MapPin size={16} className="text-[#805603]" />
                {selectedCinema.address}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#564240]">
                {selectedCinema.description}
                </p>

                <div className="mt-5 overflow-hidden rounded-lg">
                <img
                    src={selectedCinema.image}
                    alt={`Imagen de ${selectedCinema.name}`}
                    className="h-48 w-full object-cover"
                />
                </div>

                <div className="mt-3 rounded bg-[#F2EDE2] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#805603]">
                {selectedCinema.status}
                </div>

                <blockquote className="mt-4 border-l-2 border-[#805603] pl-4 text-sm italic leading-relaxed text-[#564240]">
                {selectedCinema.quote}
                </blockquote>
            </div>

            <a
                href="#archivo"
                className="mt-6 flex items-center justify-center gap-2 rounded bg-[#500606] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#2A2420]"
            >
                Consultar archivo
                <ArrowRight size={15} />
            </a>
            </div>
        </div>
        </div>
    </div>
    </section>

    {/* DOSSIER */}
    <section
    id="archivo"
    className="scroll-mt-24 bg-[#F2EDE2] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
    <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#805603]">
            <BookOpen size={17} />
            Archivo y memoria
            </div>

            <h2 className="font-serif text-3xl text-[#500606] sm:text-4xl">
            Historias detrás de la pantalla
            </h2>
        </div>

        <p className="max-w-lg text-sm leading-relaxed text-[#564240]">
            Cada ficha reúne información, fotografías y recuerdos
            relacionados con los antiguos espacios cinematográficos.
        </p>
        </div>

        <article className="grid overflow-hidden rounded-xl bg-[#FEF9EE] shadow-sm lg:grid-cols-12">
        <div className="relative min-h-[300px] lg:col-span-5">
            <img
            src="/images/aliatar.webp"
            alt="Fachada del Cine Aliatar"
            className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute bottom-4 left-4 rounded bg-[#FEF9EE]/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#500606]">
            Cine Aliatar · Granada
            </div>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#805603]">
            Expediente destacado
            </span>

            <h3 className="mt-3 font-serif text-3xl text-[#500606]">
            Cine Aliatar
            </h3>

            <p className="mt-5 text-sm leading-relaxed text-[#564240]">
            Una aproximación a la memoria de los espacios
            cinematográficos de Granada. Queremos reunir documentación,
            fotografías y testimonios que permitan reconstruir sus
            historias y su relación con la ciudad.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#564240]">
            Esta ficha se ampliará con información histórica
            documentada y materiales procedentes del archivo.
            </p>

            <div className="mt-8">
            <Link
                href="/contacto"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#500606] hover:text-[#805603]"
            >
                Compartir información sobre este cine
                <ArrowRight size={16} />
            </Link>
            </div>
        </div>
        </article>
    </div>
    </section>

    {/* ARCHIVO CIUDADANO */}
    <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
    <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-xl bg-[#500606] p-6 text-[#FEF9EE] sm:p-10 lg:p-14">
        <Film
            className="pointer-events-none absolute -bottom-12 -right-8 opacity-10"
            size={240}
        />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F6BD67]">
                <Heart size={16} />
                Archivo abierto
            </div>

            <h2 className="max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
                ¿Conservas una fotografía, una entrada o un recuerdo del cine?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#FEF9EE]/80 sm:text-base">
                Queremos recuperar la memoria cinematográfica de Granada
                a través de las personas que la vivieron. Tu recuerdo
                puede ayudar a reconstruir la historia de nuestros barrios.
            </p>
            </div>

            <div className="lg:col-span-4">
            <Link
                href="/contacto"
                className="flex items-center justify-center gap-2 rounded bg-[#FEF9EE] px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-[#500606] transition hover:bg-[#F6BD67]"
            >
                Aportar un recuerdo
                <ArrowRight size={16} />
            </Link>

            <p className="mt-3 text-center text-xs text-[#FEF9EE]/60">
                Fotografías · Entradas · Testimonios
            </p>
            </div>
        </div>
        </div>
    </div>
    </section>

    {/* CTA FINAL */}
    <section className="border-t border-[#500606]/10 bg-[#F8F3E8] px-5 py-12 text-center sm:px-8">
    <div className="mx-auto max-w-3xl">
        <Landmark className="mx-auto mb-4 text-[#805603]" size={28} />

        <h2 className="font-serif text-2xl text-[#500606] sm:text-3xl">
        El cine también forma parte de la historia de nuestros barrios.
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-[#564240]">
        Descubre el proyecto y acompáñanos en la recuperación de
        la memoria cinematográfica de Granada.
        </p>

        <Link
        href="/quienes-somos"
        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#500606] hover:text-[#805603]"
        >
        Conoce el proyecto
        <ArrowRight size={16} />
        </Link>
    </div>
    </section>
</main>
);
}
