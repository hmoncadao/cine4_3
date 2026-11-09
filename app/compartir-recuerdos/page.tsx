
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import {
  ArrowRight,
  Camera,
  Film,
  ImagePlus,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  ShieldCheck,
  Trash2,
  UserRound,
  Heart,
  CheckCircle2,
} from "lucide-react";

const materialTypes = [
  { value: "fotografia", label: "Fotografía", icon: Camera },
  { value: "entrada", label: "Entrada o cartel", icon: Paperclip },
  { value: "video", label: "Vídeo o grabación", icon: Film },
  { value: "testimonio", label: "Testimonio", icon: MessageCircle },
  { value: "recuerdo", label: "Recuerdo personal", icon: Heart },
  { value: "documento", label: "Documento histórico", icon: ImagePlus },
];

const decades = [
  "Antes de 1940",
  "Años 40",
  "Años 50",
  "Años 60",
  "Años 70",
  "Años 80",
  "Años 90",
  "2000 en adelante",
  "No lo recuerdo",
];

export default function ArchivoAbiertoPage() {
  const [materials, setMaterials] = useState<string[]>(["fotografia"]);
  const [decade, setDecade] = useState("");
  const [identity, setIdentity] = useState("anonimo");
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleMaterial(value: string) {
    setMaterials((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    setFiles((previous) => [...previous, ...selected]);
    event.target.value = "";
  }

  function removeFile(index: number) {
    setFiles((previous) => previous.filter((_, i) => i !== index));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Aquí se conectará posteriormente el formulario con el sistema de envío.
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="bg-[#FEF9EE] text-[#2A2420]">
      {/* CABECERA EDITORIAL */}
      <section className="px-5 py-20 md:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
            <span className="h-2 w-2 rounded-full bg-[#500606]" />
            Archivo abierto · Memoria ciudadana
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-['Bodoni_Moda'] text-5xl font-normal leading-[1.08] text-[#2A2420] md:text-7xl lg:text-8xl">
                Los recuerdos
                <br />
                <span className="italic text-[#500606]">también proyectan.</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="max-w-lg text-lg leading-relaxed text-[#564240]">
                Cada cine guarda una historia. Una película, una cita, una
                tarde de domingo o una entrada que todavía conservas.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#564240]">
                Ayúdanos a reconstruir la memoria de los cines de Granada.
                Tu recuerdo, por pequeño que parezca, importa.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#DCC0BD] pt-5">
            <p className="text-xs uppercase tracking-[0.15em] text-[#805603]">
              Una iniciativa para conservar la memoria cinematográfica del barrio
            </p>
          </div>
        </div>
      </section>

      {/* FORMULARIO */}
      <section className="bg-[#F8F3E8] px-5 py-16 md:px-10 lg:py-24">
        <div className="mx-auto max-w-5xl">
          {submitted ? (
            <div className="rounded-sm bg-[#FEF9EE] px-6 py-16 text-center md:px-16">
              <CheckCircle2 className="mx-auto mb-6 h-12 w-12 text-[#805603]" />
              <h2 className="font-['Bodoni_Moda'] text-4xl text-[#500606]">
                Gracias por compartir tu memoria.
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#564240]">
                Tu recuerdo es una pieza más de la historia de nuestros cines.
                Este formulario todavía no está conectado a un sistema de
                recepción, por lo que tu aportación no se ha enviado realmente.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 border border-[#500606] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#500606] transition hover:bg-[#500606] hover:text-[#FEF9EE]"
              >
                Volver al formulario
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#FEF9EE] p-6 md:p-12">
              {/* INTRO FORMULARIO */}
              <div className="mb-12 flex flex-col gap-4 border-b border-[#DCC0BD] pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
                    Cuaderno de memoria · 01
                  </span>
                  <h2 className="mt-3 font-['Bodoni_Moda'] text-4xl text-[#500606] md:text-5xl">
                    Comparte tu recuerdo
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#564240]">
                  No necesitas tenerlo todo claro. Puedes rellenar únicamente
                  aquello que recuerdes.
                </p>
              </div>

              {/* 01 MATERIAL */}
              <div className="mb-12">
                <SectionTitle number="01" title="¿Qué quieres compartir?" />
                <p className="mb-5 text-sm text-[#564240]">
                  Puedes seleccionar varias opciones.
                </p>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {materialTypes.map((item) => {
                    const Icon = item.icon;
                    const selected = materials.includes(item.value);

                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => toggleMaterial(item.value)}
                        className={`flex min-h-[105px] flex-col items-center justify-center gap-3 border p-4 text-center transition ${
                          selected
                            ? "border-[#500606] bg-[#500606] text-[#FEF9EE]"
                            : "border-[#E7D9C9] bg-[#F8F3E8] text-[#564240] hover:border-[#500606]"
                        }`}
                      >
                        <Icon size={24} strokeWidth={1.5} />
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 02 CINE */}
              <div className="mb-12">
                <SectionTitle number="02" title="¿De qué cine hablamos?" />

                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Nombre del cine o sala">
                    <input
                      name="cinema"
                      type="text"
                      list="cinemas"
                      placeholder="Ej. Cine Madrigal"
                      className="form-input"
                    />
                  </Field>

                  <Field label="Barrio o ubicación">
                    <input
                      name="location"
                      type="text"
                      placeholder="Ej. Centro, calle..."
                      className="form-input"
                    />
                  </Field>
                </div>

                <div className="mt-5">
                  <Field label="¿Qué recuerdas de ese lugar?">
                    <textarea
                      name="cinema_details"
                      rows={3}
                      placeholder="La fachada, la entrada, las butacas, el ambiente..."
                      className="form-input resize-none"
                    />
                  </Field>
                </div>
              </div>

              {/* 03 RELATO */}
              <div className="mb-12">
                <SectionTitle number="03" title="Cuéntanos tu recuerdo" />

                <Field label="Tu historia">
                  <textarea
                    name="story"
                    rows={7}
                    required
                    placeholder="¿Con quién ibas al cine? ¿Qué película viste? ¿Era una cita especial? ¿Qué recuerdas de aquella tarde?..."
                    className="form-input min-h-[210px] resize-y"
                  />
                </Field>

                <div className="mt-5">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#805603]">
                    ¿De qué época es tu recuerdo?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {decades.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setDecade(item)}
                        className={`border px-4 py-2 text-xs transition ${
                          decade === item
                            ? "border-[#500606] bg-[#500606] text-[#FEF9EE]"
                            : "border-[#E7D9C9] text-[#564240] hover:border-[#500606]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="decade" value={decade} />
                  <input
                    name="specific_date"
                    type="text"
                    placeholder="Otra fecha aproximada (opcional)"
                    className="form-input mt-3"
                  />
                </div>
              </div>

              {/* 04 ARCHIVOS */}
              <div className="mb-12">
                <SectionTitle number="04" title="¿Conservas algún documento?" />

                <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#B99A83] bg-[#F8F3E8] px-6 py-12 text-center transition hover:border-[#500606] hover:bg-[#F2EDE2]">
                  <ImagePlus size={34} strokeWidth={1.4} className="text-[#500606]" />
                  <span className="mt-4 font-['Bodoni_Moda'] text-2xl text-[#500606]">
                    Añade fotografías o documentos
                  </span>
                  <span className="mt-2 text-sm text-[#564240]">
                    Fotografías, entradas, carteles, programas o vídeos.
                  </span>
                  <span className="mt-5 border border-[#500606] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#500606]">
                    Seleccionar archivos
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf,.mp4,.mov"
                    onChange={handleFiles}
                    className="sr-only"
                  />
                </label>

                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div
                        key={`${file.name}-${index}`}
                        className="flex items-center justify-between gap-3 bg-[#F8F3E8] p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Paperclip size={18} className="shrink-0 text-[#805603]" />
                          <span className="truncate text-sm text-[#564240]">
                            {file.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          aria-label={`Eliminar ${file.name}`}
                          className="shrink-0 text-[#564240] hover:text-[#500606]"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-3 text-xs leading-relaxed text-[#564240]">
                  También puedes compartir tu recuerdo sin adjuntar ningún archivo.
                </p>
              </div>

              {/* 05 AUTOR */}
              <div className="mb-12">
                <SectionTitle number="05" title="¿Quién comparte este recuerdo?" />

                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Nombre o seudónimo (opcional)">
                    <input
                      name="name"
                      type="text"
                      placeholder="¿Cómo te gustaría aparecer?"
                      className="form-input"
                    />
                  </Field>

                  <Field label="Correo electrónico (opcional)">
                    <input
                      name="email"
                      type="email"
                      placeholder="Para contactar contigo"
                      className="form-input"
                    />
                  </Field>
                </div>

                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#805603]">
                    ¿Cómo quieres aparecer?
                  </p>

                  <div className="space-y-3">
                    {[
                      { value: "anonimo", label: "De forma anónima" },
                      { value: "nombre", label: "Con mi nombre" },
                      { value: "seudonimo", label: "Con un seudónimo" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex cursor-pointer items-center gap-3 text-sm text-[#564240]"
                      >
                        <input
                          type="radio"
                          name="identity"
                          value={item.value}
                          checked={identity === item.value}
                          onChange={() => setIdentity(item.value)}
                          className="accent-[#500606]"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>

                  {identity === "seudonimo" && (
                    <input
                      name="pseudonym"
                      type="text"
                      required
                      placeholder="Escribe tu seudónimo"
                      className="form-input mt-4"
                    />
                  )}
                </div>
              </div>

              {/* CONSENTIMIENTOS */}
              <div className="mb-10 space-y-4 border-t border-[#DCC0BD] pt-8">
                <div className="flex items-center gap-2 text-[#500606]">
                  <ShieldCheck size={20} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Privacidad y autorización
                  </span>
                </div>

                <label className="flex items-start gap-3 text-sm leading-relaxed text-[#564240]">
                  <input
                    type="checkbox"
                    name="privacy"
                    required
                    className="mt-1 shrink-0 accent-[#500606]"
                  />
                  <span>
                    He leído la política de privacidad y acepto el tratamiento
                    de mis datos para gestionar esta aportación.
                  </span>
                </label>

                <label className="flex items-start gap-3 text-sm leading-relaxed text-[#564240]">
                  <input
                    type="checkbox"
                    name="publication"
                    required
                    className="mt-1 shrink-0 accent-[#500606]"
                  />
                  <span>
                    Autorizo la utilización del material y del relato para su
                    difusión cultural y publicación en el archivo, según las
                    condiciones de autorización correspondientes.
                  </span>
                </label>
              </div>

              {/* ENVÍO */}
              <div className="flex flex-col gap-5 border-t border-[#DCC0BD] pt-8 md:flex-row md:items-center md:justify-between">
                <p className="max-w-md text-xs leading-relaxed text-[#564240]">
                  Tu aportación puede ayudar a recuperar una parte de la historia
                  de Granada que todavía vive en la memoria de sus vecinos.
                </p>

                <button
                  type="submit"
                  className="flex shrink-0 items-center justify-center gap-3 bg-[#500606] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FEF9EE] transition hover:bg-[#6E1D19]"
                >
                  Compartir recuerdo
                  <ArrowRight size={17} />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* CIERRE */}
      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#805603]">
            Archivo de memoria colectiva
          </span>
          <h2 className="mt-5 font-['Bodoni_Moda'] text-4xl leading-tight text-[#500606] md:text-6xl">
            Las historias no desaparecen mientras alguien las recuerde.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#564240]">
            Revivir el barrio a través del cine también es escuchar a quienes
            lo vivieron.
          </p>
        </div>
      </section>
    </main>
  );
}

function SectionTitle({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#500606] text-xs font-semibold text-[#FEF9EE]">
        {number}
      </span>
      <h3 className="font-['Bodoni_Moda'] text-3xl leading-tight text-[#2A2420]">
        {title}
      </h3>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold uppercase tracking-wider text-[#805603]">
        {label}
      </label>
      {children}
    </div>
  );
}
