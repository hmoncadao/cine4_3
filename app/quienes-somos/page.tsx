import React from "react";

// Tipado de imágenes
interface ImageCollection {
  archive: string;
  projector: string;
  screening: string;
}

const images: ImageCollection = {
  archive:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCvgn_FQZ6e69ZkIQHWwrpc_MeajBnD5WzXzIEzn6E_BPMTdwcveJIA8WGti39VeF-OrirlsGfAZABUtTX7wfLm4BbAQQzfjB_-Tv_UzN2qejUt3bOPuCI5ezJB4jbIwspFCDviq0_N7YcjshEiTRrhma4qZPcq0bOgAZDafMO3JjOc-bia8hSjNKbtblFT4JERD2xZtC_LsDcUSAjmddwfDWCzB-iYuV47sCQlgk08",
  projector:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCoqhrzysrL0xl9zp2Qx_UYDW_gnhBYAxoNuAnDomExBh0_NSP1jE_IGVBTnHtZiGgHq4xLZBEWgrR_opdsclPXRcO2-Mw9fNQiaj45yF9M_rM5MTJ1oTVlUfPYYo7og7r6rsV5pH8i9prEbb1Voce_qXVEtA79C7yBJk01rqrX1VPUWbMHg5Eylcm7GLFSBdhgm6vnf7BSaghw8vVZMCWrbRtNr-EDWqzOfN5q8KU0",
  screening:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA138aauoldy-ndiHqL9dVsv1xbZqnv4xIOvkfEp39KbmmSrhBCNlHl30H-86TCevhwKbmxbDBh-BMZ2uytGgKpFM8fgPnG4mNjuKylJmJmMxR1FeNGIKe4we5OWDoLuWSx7TczGzwMPnTVIvC5scFiTzS7nIJj-HbRaclDMsYY2kJtAXQwFBqMdAhtXpfsGrHP9ZO7eXc6A_W3EUv3_A2fJCRtKHmUeYtMCDakO4sE",
};

// Tipado del equipo
interface TeamMember {
  code: string;
  role: string;
  name: string;
  description: string;
  detail: string;
  icon: string;
  image: string;
}

const team: TeamMember[] = [
  {
    code: "DOC-01 // DIRECCIÓN",
    role: "DIRECCIÓN ARTÍSTICA & ARCHIVO",
    name: "Dra. Irene Valls",
    description:
      "Historiadora del Cine (UCM) y conservadora de patrimonio fílmico. Especialista en salas de postguerra en la Península Ibérica.",
    detail: "18 AÑOS EN PRESERVACIÓN",
    icon: "local_activity",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAxLop66gjys4wJZ1P5LdhS_lhJ05MYxoBzXZY8FpTBULSh0s_Mn0ql9ouISuWXFT3puJBof1VBb2U2mAAdeJ0Y0GE5WX3-3ajPP2EzJRuxJcG_R7edpWOPf0cMS6_3rNDngiZ5Z4R6BIlrs_n6ot1qzK-2od0z2A3o5FATHHAUu6wbtfBgp_gFSDSs0rotTa-pH86YbVzQldQcZncThVz4kyJ9W8J86-m7KUyRtLxa",
  },
  {
    code: "DOC-02 // TALLER",
    role: "JEFE DE PROYECCIÓN MECÁNICA",
    name: "Mateo Benítez",
    description:
      "Proyeccionista de tercera generación. Comenzó como aprendiz en el Cine Argüelles en 1982. Custodio de la colección de cabinas móviles.",
    detail: "+3.000 ROLLOS PROYECTADOS",
    icon: "precision_manufacturing",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD13FhYLeRYkHGfwomgLfGThrLfuoUYLoSUMKffK18yZehSUdiQq3lQfNuA5zev0o1Omxbhyzi3LFGLhCFB7KO9v5tM0Uiu2X0fdAGzAx_3P9TeGSCljUtCWCIeEFnzRhI-ha5CA2dGMluDFa-bk4X5HWnvjmoOnUvKNjB5d95CWAii9oZmUkhWEF6ikCg6t3OGzY5zf9OUvYhDBq0-vAdAufYHVtJZ51DM9dGF_CAQ",
  },
  {
    code: "DOC-03 // MEMORIA",
    role: "INVESTIGADORA DE HISTORIA ORAL",
    name: "Lucía Carmona",
    description:
      "Antropóloga visual e investigadora barrial. Coordina las grabaciones testimoniales de espectadores mayores y extrabajadores de cines.",
    detail: "RESPONSABLE DEL FONDO AUDIO",
    icon: "record_voice_over",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC5qQ1B-x7b0ku-bZeMJIKbSIHaAUmwgmbpGFZpYp2H_XRDwDO2PUidlVy5g-w1Sb6jmDGZcPdop4z3SYQNQ_6G3179Psy6MIG83JTryz2R2jqdfApQultXjZQ9TOHIa-fuqGEGNuvyTLPWLpTY_t7VpzEMi7Rr2w1Vp8rqLp2NSVuJDRHqVFsblB-wOkJUQLOfiLFzJyihqqrQWM-eZpchKyKVT4gcifW4z3p8jbqj",
  },
  {
    code: "DOC-04 // CIUDAD",
    role: "MEDIACIÓN URBANA Y LICENCIAS",
    name: "Gabriel Santoro",
    description:
      "Arquitecto y gestor cultural. Articula los acuerdos con las asociaciones vecinales y canaliza los permisos de uso de calzada y plazas públicas.",
    detail: "COORDINACIÓN TERRITORIAL",
    icon: "public",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAgMNkx0QDQkyfJN9924WOGngvYh7GT-cLhtysnmt50zl64Y2ECaAuy-B1_ZdyI3wLMefGy3IhJN46kdDKrb0dd1TV570-Afc4-SLx8gIvQjff6eCNoUf-wld79ixh68WCOD0K7_urLP8rfvwdwhSHyXo1stC2AIuju3ga9634pvfvXFIelDyqdE12Kdzni1OI9dgQEbujL2eTDr9DlJxkfL1CxnCUvQP1Vs5IWUUJz",
  },
];

// Tipado de ejes
interface Axis {
  number: string;
  icon: string;
  title: string;
  description: string;
  label: string;
  value: string;
}

const axes: Axis[] = [
  {
    number: "01",
    icon: "travel_explore",
    title: "Arqueología Urbana & Emocional",
    description:
      "Cartografiamos las salas clausuradas, teatros reconvertidos en supermercados y solares baldíos. Recolectamos folletos de mano, billetes de taquilla, fotografías de familia y testimonios orales de trabajadores de cabina antes de que su rastro desaparezca de la memoria comunitaria.",
    label: "FONDO DOCUMENTAL",
    value: "3.400 ARCHIVOS DIGITALES",
  },
  {
    number: "02",
    icon: "apartment",
    title: "Espacio Público Democrático",
    description:
      "Mediación con asociaciones vecinales, asambleas barriales y corporaciones locales para la pacificación temporal del espacio urbano. Transformamos esquinas hostiles y solares abandonados en oasis culturales de convivencia segura, respetuosa y libre de consumo forzoso.",
    label: "LOCALIZACIONES",
    value: "26 PLAZAS ACTIVAS",
  },
  {
    number: "03",
    icon: "school",
    title: "Pedagogía Cinematográfica",
    description:
      "Talleres prácticos de iniciación a la emulsión fotoquímica, montaje manual en moviola y mantenimiento mecánico para jóvenes proyeccionistas. Democratizamos el conocimiento técnico del siglo XX para que las nuevas generaciones aprendan a preservar y hacer circular el patrimonio celuloide.",
    label: "ALUMNOS FORMADOS",
    value: "120 OPERADORES JÓVENES",
  },
];

// Tipado del componente Eyebrow
interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <span className={`font-sans text-[11px] font-semibold uppercase tracking-[.14em] ${className}`}>
      {children}
    </span>
  );
}

type MetadataItem = [string, string | number];

interface MetadataProps {
  items: MetadataItem[];
}

function Metadata({ items } : MetadataProps) {
  return (
    <div className="grid grid-cols-3 gap-2 rounded bg-[#ede8dd] p-3 text-center">
      {items.map(([label, value]) => (
        <div key={label}>
          <span className="mb-1 block text-[10px] uppercase tracking-wider text-[#564240]">
            {label}
          </span>
          <span className="text-xs font-semibold text-[#2a2420]">{value}</span>
        </div>
      ))}
    </div>
  );
}

interface TechniqueCardProps {
  image: string;
  tag: string;
  badge: string;
  eyebrow: string;
  reference: string;
  title: string;
  description: string;
  metadata: MetadataItem[];
}

function TechniqueCard({ image, tag, badge, eyebrow, reference, title, description, metadata } : TechniqueCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded bg-[#f2ede2] shadow-md">
      <div className="relative h-72 sm:h-80">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <span className="absolute left-4 top-4 rounded bg-[#2a2420]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#fef9ee]">
          {tag}
        </span>
        <span className="absolute bottom-4 right-4 rounded bg-[#fef9ee] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#500606]">
          {badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div>
          <div className="flex flex-wrap justify-between gap-2 pb-2 text-[10px] font-semibold tracking-widest text-[#805603]">
            <span>{eyebrow}</span>
            <span>{reference}</span>
          </div>
          <h3 className="mb-2 font-serif text-2xl font-semibold text-[#2a2420]">{title}</h3>
          <p className="text-sm leading-7 text-[#564240]">{description}</p>
        </div>
        <Metadata items={metadata} />
      </div>
    </article>
  );
}

export default function PageBody() {
  return (
    <main className="min-h-screen bg-[#fef9ee] text-[#1d1c15]">
      {/* Archival running header */}
      <section className="bg-[#ede8dd] px-5 py-3 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 font-sans text-[11px] font-semibold tracking-[.14em] text-[#564240] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#500606]">CAPÍTULO I // LA MEMORIA PROYECTADA</span>
            <span className="text-[#dcc0bd]">•</span>
            <span className="rounded bg-[#fef9ee] px-2 py-1 text-[#2a2420]">[ARCH-DOC 01]</span>
          </div>
          <div className="flex flex-wrap gap-2 text-[#805603]">
            <span>ACTA FUNDACIONAL</span><span>•</span>
            <span>EDICIÓN ITINERANTE</span><span>•</span>
            <span>PROYECCIÓN MECÁNICA 35MM / 16MM</span>
          </div>
        </div>
      </section>

      {/* Editorial hero */}
      <section className="px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#805603]" />
                <Eyebrow className="text-[#805603]">DOSSIER CURATORIAL // IDENTIDAD &amp; RESISTENCIA</Eyebrow>
              </div>
              <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#500606] sm:text-6xl lg:text-7xl">
                Revivir el latido del barrio a través del haz de luz.
              </h1>
            </div>
            <aside className="flex flex-col gap-3 rounded bg-[#f8f3e8] p-6 shadow-sm lg:col-span-4">
              <Eyebrow className="text-[#805603]">REGISTRO DE INTENCIONES</Eyebrow>
              <p className="text-[15px] leading-7 text-[#564240]">
                No somos un festival estival ni un pase comercial al fresco. Somos un colectivo de archivistas, proyeccionistas y vecinos empeñados en desenterrar las salas desaparecidas para devolver la liturgia del cine a los adoquines.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dcc0bd] pt-3 font-sans text-[11px] text-[#2a2420]">
                <span>TOMO II / PÁG. 14</span>
                <span className="font-bold text-[#500606]">BARRIO DEL CARMEN • MADRID SUR</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Archive and manifesto */}
      <section className="bg-[#f8f3e8] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <article className="flex flex-col gap-4 rounded bg-[#fef9ee] p-5 shadow-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ede8dd] pb-3">
                <Eyebrow className="text-[#805603]">EXPEDIENTE FOTOGRÁFICO</Eyebrow>
                <span className="rounded bg-[#ede8dd] px-2 py-1 text-[10px] font-semibold text-[#1d1c15]">35MM CONTACT-SHEET</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded bg-[#2a2420]">
                <img src={images.archive} alt="Fotografía de archivo de la fachada del Gran Teatro Cervantes en 1964" className="h-full w-full object-cover contrast-125 sepia-[.25]" />
                <span className="absolute bottom-3 left-3 rounded bg-[#2a2420]/90 px-3 py-1.5 text-[10px] tracking-widest text-[#f5f0e5]">PLACA 18 × 24 CM • EMULSIÓN PLATA</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#500606]">REGISTRO: FRM-0652 // GRAN TEATRO CERVANTES (1964)</span>
                  <span className="rounded bg-[#ffdad6]/40 px-2 py-1 text-[10px] font-semibold text-[#ba1a1a]">[DERRIBADO EN 1985]</span>
                </div>
                <p className="text-sm leading-6 text-[#564240]">
                  Fotografía recuperada del fondo fotográfico municipal. Sala de 840 butacas de madera de roble, derribada para construir un aparcamiento de residentes. En su solar hoy proyectamos cada primer viernes de septiembre sobre la medianera de ladrillo visto.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded bg-[#f2ede2] p-3 font-sans text-[10px] tracking-wider">
                <div><span className="mb-1 block text-[#564240]">COBERTURA ORIGINAL:</span><strong className="text-[#2a2420]">12 DISTRITOS</strong></div>
                <div><span className="mb-1 block text-[#564240]">SALAS PERDIDAS:</span><strong className="text-[#500606]">48 EDIFICIOS REGISTRADOS</strong></div>
              </div>
            </article>
            <div className="flex items-center gap-4 rounded bg-[#ede8dd] p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#6e1d19] text-2xl text-[#fef9ee]">⌛</div>
              <div>
                <Eyebrow className="text-[#805603]">ARCHIVO DE HISTORIA ORAL</Eyebrow>
                <h3 className="font-serif text-2xl text-[#2a2420]">184 Testimonios Registrados</h3>
                <p className="text-xs leading-5 text-[#564240]">Vecinos, acomodadoras, proyeccionistas y taquilleras de 1952 a 1989.</p>
              </div>
            </div>
          </div>

          <article className="flex flex-col gap-5 lg:col-span-7 lg:pl-4">
            <div className="flex items-center gap-2 text-[#500606]">
              <span className="text-xl">▤</span>
              <Eyebrow>TEXTO FUNDACIONAL</Eyebrow>
            </div>
            <h2 className="font-serif text-4xl leading-tight text-[#2a2420] sm:text-5xl">
              Manifiesto del Retorno: Por qué el cine pertenece a la plaza.
            </h2>
            <div className="space-y-6 text-base leading-8 text-[#1d1c15]">
              <p>
                El cine no nació como consumo privado ni como un flujo incesante de fotogramas digeridos en pantallas individuales. Nació como asamblea popular, fiesta comunitaria y refugio tras la jornada laboral. Cuando los barrios perdieron sus cines de sesión continua, perdieron también su mayor ágora civil.
              </p>
              <blockquote className="relative my-2 overflow-hidden rounded bg-[#ede8dd] p-6 sm:p-9">
                <span className="pointer-events-none absolute -bottom-16 -right-2 font-serif text-[180px] leading-none text-[#9e4039]/10">”</span>
                <p className="relative z-10 font-serif text-2xl italic leading-relaxed text-[#500606] sm:text-3xl">
                  «El cine no nació para el aislamiento del teléfono ni la soledad del algoritmo. Nació para que quinientas miradas respirasen juntas al mismo segundo frente a una sábana tensada bajo las estrellas.»
                </p>
                <footer className="relative z-10 mt-5 flex flex-wrap items-center gap-3 font-sans text-[10px] font-semibold tracking-widest text-[#805603]">
                  <span>CONSEJO EDITORIAL</span><span>—</span><span>JUNIO DE 2021</span>
                </footer>
              </blockquote>
              <p>
                Nos negamos a contemplar la ciudad como un mero corredor logístico. Cuando instalamos un proyector de arco de xenón o una linterna analógica sobre una acera, suspendemos durante dos horas la tiranía del tráfico rodado y el reclamo publicitario. El haz de luz corta la noche y reconfigura la arquitectura: la medianera de una vivienda se convierte en pantalla cómplice y los balcones se transforman en palcos espontáneos.
              </p>
              <p className="text-sm text-[#564240]">
                Reivindicamos la lentitud del arrastre manual, el calor de las válvulas termoiónicas y la fricción de la película tocando la ventanilla. El celuloide posee un pulso orgánico que ninguna compresión digital podrá emular jamás.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dcc0bd] pt-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl text-[#805603]">✧</span>
                <div>
                  <p className="text-xs font-bold text-[#1d1c15]">FIRMADO POR LA ASOCIACIÓN DE AMIGOS DEL CELULOIDE</p>
                  <p className="text-xs text-[#564240]">Colectivo vecinal adscrito a la Carta Europea de Archivos Populares</p>
                </div>
              </div>
              <span className="rounded bg-[#fef9ee] px-3 py-2 text-[10px] font-semibold tracking-wider text-[#2a2420] shadow-sm">FOLIO 04 / ACTA N° 2021-B</span>
            </div>
          </article>
        </div>
      </section>

      {/* Technique */}
      <section className="px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow className="text-[#805603]">DISCIPLINA MATERIAL</Eyebrow>
              <h2 className="mt-2 max-w-4xl font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">Materia Prima &amp; Técnica: El Oficio y el Celuloide</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#564240]">
              La persistencia de la visión mediante proyectores electromecánicos restaurados pieza a pieza y la reapropiación pacífica del suelo común.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <TechniqueCard
              image={images.projector}
              tag="MÁQUINA & ARTEFACTO // 35MM"
              badge="24 FOTOGRAMAS / SEGUNDO"
              eyebrow="RESTAURACIÓN MECÁNICA"
              reference="OSSA 1968 & VICTORIA 5"
              title="El Arrastre Mecánico (24 FPS)"
              description="Operamos cabinas móviles montadas sobre remolques adaptados. Empleamos proyectores Ossa de fabricación española y Victoria 5 recuperados de cines en ruinas del levante. Cada proyección exige el enhebrado a mano, la sincronización de la cruz de malta y el empalme con acetato de etilo."
              metadata={[["CALIBRE", "35mm & 16mm"], ["OBTURACIÓN", "3 Palas 72Hz"], ["LENTE", "Anamórfica 2.39"]]}
            />
            <TechniqueCard
              image={images.screening}
              tag="TOPOLOGÍA URBANA // CONVIVENCIA"
              badge="ACCESO LIBRE Y GRATUITO"
              eyebrow="SOCIO-ESPACIAL"
              reference="PLAZA & CALLE PÚBLICA"
              title="La Grada Involuntaria (Plaza Pública)"
              description="Sin taquilla ni tornos. Los vecinos bajan sillas de playa, taburetes de fórmica y mantas de lana desde sus portales. El espacio público deja de ser un lugar de paso acelerado para convertirse en una sala de estar al aire libre donde se mezclan tres generaciones sin distinción de origen ni renta."
              metadata={[["ASIENTOS", "Aportación Libre"], ["AFORO MEDIO", "450 Vecinos"], ["PERMISO", "Uso Cultural Libre"]]}
            />
          </div>
        </div>
      </section>

      {/* Three operational pillars */}
      <section className="bg-[#f8f3e8] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8">
          <div>
            <Eyebrow className="text-[#805603]">METODOLOGÍA DE INTERVENCIÓN</Eyebrow>
            <h2 className="mt-2 max-w-5xl font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">Estructura de Acción: Los Tres Ejes Operativos</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {axes.map((axis) => (
              <article key={axis.number} className="flex flex-col justify-between gap-6 rounded bg-[#fef9ee] p-6 shadow-sm transition-shadow hover:shadow-lg">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-5xl leading-none text-[#9e4039]">{axis.number}</span>
                    <span className="text-2xl text-[#805603]" aria-hidden="true">✦</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2a2420]">{axis.title}</h3>
                  <p className="text-sm leading-7 text-[#564240]">{axis.description}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-[#ede8dd] p-3 font-sans text-[10px] text-[#2a2420]">
                  <span>{axis.label}</span><strong className="text-[#500606]">{axis.value}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curatorial team */}
      <section className="px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow className="text-[#805603]">EXPEDIENTE HUMANO</Eyebrow>
              <h2 className="mt-2 font-serif text-4xl leading-tight text-[#500606] sm:text-5xl">Ficha de Rodaje // Equipo Curatorial</h2>
            </div>
            <span className="w-fit rounded bg-[#ede8dd] px-3 py-2 font-sans text-[10px] font-semibold tracking-wider text-[#564240]">EQUIPO DE GESTIÓN Y TALLER 2025</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.code} className="group flex flex-col overflow-hidden rounded bg-[#f2ede2] shadow-sm transition-shadow hover:shadow-lg">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#2a2420]">
                  <img src={member.image} alt={`Retrato de ${member.name}`} className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded bg-[#2a2420]/90 px-2 py-1 font-sans text-[10px] tracking-widest text-[#fef9ee]">{member.code}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <Eyebrow className="text-[#805603]">{member.role}</Eyebrow>
                    <h3 className="mt-1 font-serif text-2xl text-[#2a2420]">{member.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#564240]">{member.description}</p>
                  </div>
                  <div className="flex items-center gap-2 border-t border-[#dcc0bd] pt-3 font-sans text-[10px] font-semibold tracking-wide text-[#2a2420]">
                    <span className="text-[#500606]" aria-hidden="true">✦</span>{member.detail}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community archive call to action */}
      <section className="px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-xl bg-[#500606] p-7 text-[#fef9ee] shadow-xl sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#6e1d19]/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-8 h-80 w-80 rounded-full bg-[#805603]/20 blur-3xl" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-8">
              <div className="flex items-center gap-2 text-[#ffddb1]">
                <span aria-hidden="true">✧</span>
                <Eyebrow>LLAMAMIENTO CIUDADANO ABIERTO</Eyebrow>
              </div>
              <h2 className="font-serif text-4xl leading-tight text-[#fef9ee] sm:text-5xl">¿Conserva fotografías, programas o entradas de un cine de su barrio?</h2>
              <p className="max-w-2xl text-base leading-7 text-[#fef9ee]/90">
                El archivo de <em>El Cine Vuelve a la Calle</em> se construye gracias a las donaciones y préstamos temporales de los vecinos. Digitalizamos sus materiales en alta resolución sin coste alguno y se los devolvemos con un certificado oficial de preservación comunitaria.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs text-[#fef9ee]/80">
                <span>✓ Digitalización in situ</span>
                <span>✓ Devolución garantizada en 48h</span>
                <span>✓ Atribución en catálogo público</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <a href="/contacto" className="flex items-center justify-center gap-2 rounded bg-[#fef9ee] px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-[#500606] shadow-md transition-colors hover:bg-[#ede8dd]">
                <span aria-hidden="true">↥</span> APORTAR MATERIAL AL ARCHIVO
              </a>
              <a href="/cines-con-historia" className="flex items-center justify-center gap-2 rounded px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-[#fef9ee] transition-colors hover:bg-white/10">
                CONSULTAR MAPA DE SALAS REGISTRADAS <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Archival colophon: kept as part of the page body, not the site footer */}
      <section className="px-5 pb-8 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 rounded bg-[#ede8dd] px-5 py-4 text-center font-sans text-[10px] tracking-wider text-[#564240] md:flex-row md:text-left">
          <span>PROYECTO DE RESCATE ANALÓGICO • DEPÓSITO CULTURAL N° M-39201-2021</span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>MEMORIA VECINAL</span><span>•</span>
            <span>PROYECCIÓN POPULAR</span><span>•</span>
            <span className="font-bold text-[#500606]">ACCESO PÚBLICO IRRENUNCIABLE</span>
          </div>
        </div>
      </section>
    </main>
  );
}
