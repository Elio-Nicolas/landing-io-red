import { ArrowUpRight, FileText, Factory, DraftingCompass, ClipboardList } from "lucide-react";

const areas = [
  {
    icon: DraftingCompass,
    title: "Dibujo y documentación técnica",
    detail: "Planos en AutoCAD, esquemas en EPLAN, actualización de documentación e interpretación de planos existentes.",
  },
  {
    icon: Factory,
    title: "Automatización y tecnología industrial",
    detail: "Interpretación de esquemas de control, documentación de sistemas de automatización y redes industriales.",
  },
  {
    icon: ClipboardList,
    title: "Mantenimiento y soporte técnico",
    detail: "Relevamiento de equipos, análisis y documentación de situaciones de mantenimiento y seguimiento de mejoras.",
  },
];

export default function IndustrialBranch() {
  return (
    <section id="areas" className="border-y border-slate-200 bg-white px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">Ingeniería y servicios industriales</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl md:text-5xl">Información técnica clara para trabajar mejor.</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 md:justify-self-end md:text-lg">
            Documentación, relevamientos y soporte para proyectos y operaciones industriales. Un servicio orientado a que planos, datos y avances de trabajo estén organizados y sean útiles.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {areas.map(({ icon: Icon, title, detail }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A2540] text-white"><Icon size={23} /></span>
              <h3 className="mt-7 text-xl font-semibold tracking-tight text-[#0A2540]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#0A2540] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-lg font-semibold">Conocé el alcance de los servicios industriales.</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">También incluye desarrollo de software, digitalización y gestión y seguimiento de proyectos.</p>
          </div>
          <a href="/ingenieria-industrial" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-600">
            Ver servicios <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
