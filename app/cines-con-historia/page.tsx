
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
} from "lucide-react";

import dynamic from "next/dynamic";

type Cinema = {
    id: string;
    number: string;
    name: string;
    era: string;
    address: string;
    lat: number;
    lng: number;
    description: string;
    year: string;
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
        id: "popular",
        number: "01",
        name: "Cine Popular",
        era: "inactivo",
        address: "Calle Músico Vicente Zarzo, 18002",
        lat: 37.172573102237195,
        lng: -3.6056903607319706,
        description:
            "El espacio que ocupaba este cine se corresponde actualmente a la propia calle Músico Vicente Zarzo y a edificaciones residenciales y comerciales",
        year: "1957 a 1962",
        position: { top: "40%", left: "48%" },
    },
    {
        id: "victoria",
        number: "02",
        name: "Cine Victoria",
        era: "inactivo",
        address: "Calle Sagrada Familia, 18015",
        lat: 37.190054943686185,
        lng:-3.6247596689071324,
        description:
            "Situado en la antigua calle Huesca, que desapareción en las primeras remodelaciones de la barriada de la Chana.",
        year: "1964 a 1978",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "universitario",
        number: "03",
        name: "Cine Club Universitario",
        era: "inactivo",
        address: "Campus Universitario de Fuentenueva, 18071",
        lat: 37.17988149410942,
        lng:-3.6092878742059575,
        description:
            "Trasladado de forma definitiva a otros espacios de la universidad.",
        year: "1970 a 2015",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "maracena",
        number: "04",
        name: "Cine Camino de Maracena",
        era: "inactivo",
        address: "Avenida de Maracena, 18014",
        lat: 37.201958147885826,
        lng: -3.6252949048920486,
        description:
            "Situado en el antiguo Camino de Maracena, actualmente desaparecido, en el que se construyeron viviendas y comercios.",
        year: "1965 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "tivoli",
        number: "05",
        name: "Cine Tivoli",
        era: "inactivo",
        address: "Camino Bajo de Huétor, 18008",
        lat: 37.1609378262635, 
        lng: -3.589459503042551,
        description:
            "Conocido cine de verano situado en el barrio de San Conrado.",
        year: "1977 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },


    {
        id: "paz",
        number: "06",
        name: "Cine La Paz",
        era: "inactivo",
        address: "Calle Julio Moreno Dávila y Calle Fray Juan Sánchez Cotán, 18011",
        lat: 37.20328317504458,  
        lng: -3.6041746363925427,
        description:
            "Emblemático cine de verano granadino, situado en la zona norte.",
        year: "1979 a 1982",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "vergeles",
        number: "07",
        name: "Cine Los Vergeles",
        era: "inactivo",
        address: "Entre Calle Palencia y Camino de la Zubia, 18007",
        lat: 37.159865627699645,   
        lng: -3.5964317264935306,
        description:
            "Fue cerrado definitivamente por falta de rentabilidad y demilido para constuir un supermercado en la parcela.",
        year: "1979 a 1982",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "tiburon",
        number: "08",
        name: "Cine Tiburón",
        era: "inactivo",
        address: "Calle Tiburón, 18015",
        lat: 37.18797791644591,    
        lng: -3.620486689549059,
        description:
            "Cine de verano en el barrio de la Chana.",
        year: "1984 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "carazo",
        number: "09",
        name: "Cine Azul",
        era: "inactivo",
        address: "Calle Hermanos Carazo, número 3, 18007",
        lat: 37.15653693373103,   
        lng: -3.6010020183859623,
        description:
            "Antiguo cine que formaba parte de la red de cines de del popular barrio del Zaidín.",
        year: "1959 a 1974",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "isidro",
        number: "10",
        name: "Cine San Isidro",
        era: "inactivo",
        address: "Calle San Isidro, 18005",
        lat: 37.170232504296976, 
        lng: -3.598732572355267,   
        description:
            "Antigua sala de proyección y en ocasiones cine de verano.",
        year: "1957 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "alameda",
        number: "11",
        name: "Cine Alameda",
        era: "inactivo",
        address: "Calle Martínez de la Rosa, 18002",
        lat: 37.17764650113884, 
        lng: -3.6085435318777024, 
        description:
            "Cine de verano en el centro de la ciudad.",
        year: "finales de 1950 a 1983",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "pages",
        number: "12",
        name: "Cine Pagés",
        era: "inactivo",
        address: "Calle Pagés, 18010",
        lat: 37.183831225833366, 
        lng: -3.5926196895492284,
        description:
            "Sala de proyecciones en el barrio del Albaicín.",
        year: "1972 a 1978",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "colon",
        number: "13",
        name: "Cine Colón",
        era: "inactivo",
        address: "Calle Castañeda, 18009",
        lat: 37.170735309635376,  
        lng: -3.5957089876986497,
        description:
            "Terraza de verano en el Barrio de La Virgen.",
        year: "apertura desconocida - 1962",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "bellavista",
        number: "13",
        name: "Cine Bella Vista",
        era: "inactivo",
        address: "Calle San Nicolás, 18010",
        lat: 37.170735309635376,  
        lng: -3.5957089876986497,
        description:
            "Situado en el antiguo Carril de San Nicolás, cerca del mirador con el mismo nombre.",
        year: "1954 a 1963",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "circulocatolico",
        number: "14",
        name: "Local del Círculo Católico de Obreros",
        era: "inactivo",
        address: "Calle Gran Vía de Colón, número 28, 18010",
        lat: 37.178815578477504, 
        lng: -3.598867774206002,
        description:
            "El edificio actual fue demolido cuando se transformó la Gran Vía de Colón.",
        year: "1916",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "don bosco",
        number: "15",
        name: "Club Don Bosco",
        era: "inactivo",
        address: "Calle Almuñecar, número 9, 18006",
        lat: 37.15911328666788, 
        lng: -3.603999852774727,
        description:
            "Sala de cine impulsada por el colegio Salesiano Don Bosco, en el barrio del Zaidín.",
        year: "1967 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "tristes",
        number: "16",
        name: "Cine en el Paseo de los Tristes",
        era: "inactivo",
        address: "Paseo del Padre Manjón, 18010",
        lat: 37.179057784867226, 
        lng: -3.5900406472210755, 
        description:
            "Sala de proyección en el Paseo de los Tristes, en el Albaicín.",
        year: "1956 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },


    {
        id: "florida",
        number: "17",
        name: "Cine Florida",
        era: "inactivo",
        address: "Barriada de la Encina, 18015",
        lat: 37.19054969220792, 
        lng: -3.620945076056549,
        description:
            "Parte de la red antigua de cines de barrio.",
        year: "1960 a 1966",
        position: { top: "25%", left: "28%" },
    },
    
    {
        id: "avenida",
        number: "18",
        name: "Cine Avenida",
        era: "inactivo",
        address: "Barriada de la Encina, 18015",
        lat: 37.154575553206826, 
        lng: -3.600577260925143,
        description:
            "Situado en el antiguo Camino de Dílar, actualmente sustituido por un supermecado.",
        year: "1956 a cierre desconocido",
        position: { top: "25%", left: "28%" },
    },

    {
        id: "madrigal",
        number: "19",
        name: "Cine Madrigal",
        era: "activo",
        address: "Carrera de la Virgen, 18005",
        lat: 37.17129975598612,  
        lng: -3.5979540318777845,
        description:
            "Sala histórica más emblemática de la ciudad.",
        year: "1960 a la actualidad",
        position: { top: "25%", left: "28%" },
    },

    ////////

{
    id: "cine-apolo",
    number: "20",
    name: "Cine Apolo",
    era: "inactivo",
    address: "Avenida del Dílar, número 29, 18007",
    lat: 37.159941079898076,
    lng: -3.5996170318782963,
    description: "Sala de reestreno en el Zaidín, actualmente desaparecida.",
    year: "1961 a 1980",
    position: { top: "50%", left: "50%" },
},
{
    id: "cine-maravillas-cartuja",
    number: "21",
    name: "Cine Maravillas o Cine Cartuja",
    era: "inactivo",
    address: "Carretera de Murcia, número 18, 18011",
    lat: 37.18766849189921, 
    lng: -3.597589303041442,
    description: "Sala de proyección histórica en el barrio de Cartuja.",
    year: "Década de 1950 a 1977",
    position: { top: "50%", left: "50%" },
},
{
    id: "cine-chiki-trebol",
    number: "22",
    name: "Cine Chiki o Cine Trébol",
    era: "inactivo",
    address: "Barriada de Los Pajaritos, 18014",
    lat: 37.18626522032335, 
    lng: -3.6108971318775023,
    description: "Cine de barrio antiguo, actualmente desaparecido.",
    year: "1962 a 1972",
    position: { top: "50%", left: "50%" },
},
{
    id: "cine-avenida-astoria",
    number: "23",
    name: "Cine Avenida o Cine Astoria",
    era: "inactivo",
    address: "Avenida de la Constitución, número 96, 18014",
    lat: 37.18710608184321, 
    lng: -3.609676403041541,
    description: "Situado en la antigua Avenida Calvo Sotelo, actualmente conocida como Avenida de la Constitución.",
    year: "1963 a 1991",
    position: { top: "50%", left: "50%" },
},
{
    id: "cine-alhambra",
    number: "24",
    name: "Cine Alhambra",
    era: "inactivo",
    address: "Calle Molinos. número 80, 18009",
    lat: 37.16995486922919,
    lng: -3.5898253030420935,
    description: "Cine en el barrio del Realejo transformado en el actual Teatro Alhambra.",
    year: "1964 a 1989",
    position: { top: "50%", left: "50%" },
},
{
    id: "multicines-neptuno",
    number: "25",
    name: "Multicines Neptuno",
    era: "activo",
    address: "Centro Comercial Neptuno, planta primera. Calle Arabial, 45, 18004 ",
    lat: 37.168935163322516, 
    lng: -3.607196558862852,
    description: "Abrió sus puertas bajo la marca Cinema 2000",
    year: "1993 a la actualidad",
    position: { top: "50%", left: "50%" },
},
{
    id: "multicines-alhambra",
    number: "26",
    name: "Multicines Alhambra",
    era: "inactivo",
    address: "Centro Comercial Alcampo. Avenida de Juan Pablo II, número 88, 18013",
    lat:37.19866637020562, 
    lng: -3.608684522622159,
    description: "Antiguo Cine dentro del centro comercial.",
    year: "1996 a 2006",
    position: { top: "50%", left: "50%" },
},

{
    id: "cine-plaza-toros",
    number: "27",
    name: "Cine Plaza de Toros",
    era: "inactivo",
    address: "Antigua Plaza de Toros de Granada, zona Triunfo, 18010",
    lat: 37.1824111204516, 
    lng: -3.5998089723548317, 
    description: "Cine de verano en la antigua Plaza de Toros, actualmente desaparecida.",
    year: "1915 a 1918",
    position: { top: "50%", left: "50%" },
},
{
    id: "cine-capitol",
    number: "28",
    name: "Cine Capitol",
    era: "inactivo",
    address: "Calle Recogidas, número 50, 18002",
    lat: 37.17088593186974, 
    lng: -3.6049676625517364,
    description: "Situaado en la calle Recogidas, esquina con Pedro Antonio de Alarcón, actualmente reconvertido en locales comerciales.",
    year: "1955 a cierre desconocido",
    position: { top: "50%", left: "50%" },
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
                                    { id: "activo", label: "Cines Activos" },
                                    { id: "inactivo", label: "Cines Inactivos" },
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            setFilter(item.id);

                                            const firstCinema =
                                                item.id === "todos"
                                                    ? cinemas[0]
                                                    : cinemas.find(
                                                        (cinema) => cinema.era === item.id
                                                    );

                                            if (firstCinema) {
                                                setSelectedCinema(firstCinema);
                                            }
                                        }}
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

                        {/* MAPA Y FICHA */}
                        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">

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

                            {/* FICHA SELECCIONADA SIN IMAGEN */}
                            <div className="flex h-[460px] flex-col justify-between overflow-y-auto rounded-lg bg-[#FEF9EE] p-5 sm:p-7 lg:col-span-5">
                                <div>
                                    {/* CABECERA DE LA FICHA */}
                                    <div className="mb-6 flex items-center justify-between gap-2 border-b border-[#500606]/10 pb-4">
                                        <span className="rounded bg-[#F2EDE2] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#500606]">
                                            Expediente {selectedCinema.number}
                                        </span>

                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#805603]">
                                            {selectedCinema.year}
                                        </span>
                                    </div>

                                    {/* NOMBRE DEL CINE */}
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#805603]">
                                        Espacio cinematográfico
                                    </span>

                                    <h3 className="mt-3 font-serif text-3xl leading-tight text-[#500606] sm:text-4xl">
                                        {selectedCinema.name}
                                    </h3>

                                    {/* LOCALIZACIÓN Y FECHA */}
                                    <div className="mt-7 border-y border-[#500606]/10 py-5">
                                        <div className="flex items-start gap-3">
                                            <MapPin
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#805603]"
                                            />

                                            <div>
                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#805603]">
                                                    Localización
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-[#2A2420]">
                                                    {selectedCinema.address}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-start gap-3">
                                            <History
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#805603]"
                                            />

                                            <div>
                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#805603]">
                                                    Fecha
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-[#2A2420]">
                                                    {selectedCinema.year}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* INFORMACIÓN */}
                                    <div className="mt-6">
                                        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#805603]">
                                            Actualmente 
                                        </p>

                                        <p className="mt-3 text-sm leading-relaxed text-[#564240]">
                                            {selectedCinema.description}
                                        </p>
                                    </div>
                                </div>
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
