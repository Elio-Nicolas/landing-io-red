import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ClipboardList, DraftingCompass, Factory, FileText, Workflow } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ingeniería y Servicios Industriales | IORed",
  description:
    "Dibujo y documentación técnica, tecnología industrial, relevamientos, soporte técnico, desarrollo de software y gestión de proyectos para empresas e industrias.",
};

const services = [
  {
    number: "01",
    icon: DraftingCompass,
    title: "Dibujo y documentación técnica",
    intro: "Elaboración, edición y actualización de documentación gráfica para proyectos y sistemas.",
    items: [
      "Dibujo de planos eléctricos mediante AutoCAD.",
      "Elaboración y edición de esquemas eléctricos con EPLAN.",
      "Interpretación, actualización y organización de planos existentes.",
      "Preparación de documentación técnica de apoyo para proyectos y relevamientos.",
    ],
  },
  {
    number: "02",
    icon: Factory,
    title: "Automatización y tecnología industrial",
    intro: "Soporte documental y análisis de información técnica vinculada con sistemas industriales.",
    items: [
      "Interpretación de planos y esquemas de control.",
      "Documentación técnica de sistemas de automatización.",
      "Documentación de redes industriales.",
      "Asistencia documental en proyectos de automatización.",
    ],
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Mantenimiento y soporte técnico industrial",
    intro: "Relevamiento y documentación para comprender situaciones de mantenimiento y facilitar el seguimiento de mejoras.",
    items: [
      "Relevamiento de equipos e instalaciones.",
      "Análisis y documentación de situaciones vinculadas con mantenimiento eléctrico.",
      "Interpretación de planos eléctricos, mecánicos, neumáticos e hidráulicos.",
      "Documentación de intervenciones y seguimiento de mejoras.",
    ],
  },
  {
    number: "04",
    icon: Workflow,
    title: "Desarrollo de software y digitalización",
    intro: "Soluciones informáticas adaptadas a procesos y necesidades específicas.",
    items: [
      "Desarrollo de aplicaciones y sistemas de gestión a medida.",
      "Sistemas para inventarios, materiales y recursos.",
      "Digitalización de procesos administrativos y operativos.",
      "Bases de datos e integración de sistemas mediante APIs.",
      "Automatización de tareas e indicadores de gestión.",
    ],
  },
  {
    number: "05",
    icon: FileText,
    title: "Gestión y seguimiento de proyectos",
    intro: "Organización de actividades, recursos e información para facilitar el control y la toma de decisiones.",
    items: [
      "Planificación y seguimiento de actividades.",
      "Organización y control de recursos materiales.",
      "Seguimiento de avances, pendientes y entregables.",
      "Elaboración de reportes y documentación de proyecto.",
      "Coordinación de información entre áreas y participantes.",
    ],
  },
];

const workModes = [
  { title: "Trabajo puntual", text: "Una tarea específica, con alcance y entregables definidos." },
  { title: "Proyecto", text: "Una solución organizada por etapas, con objetivos y seguimiento." },
  { title: "Soporte periódico", text: "Acompañamiento ante necesidades técnicas o de gestión recurrentes." },
];

export default function IndustrialServicesPage() {
  return (
    <>
      <Header />
      <main className="bg-[#F8FAFC] pt-20">
        <section className="relative overflow-hidden bg-[#071626] px-5 py-20 text-white md:px-8 md:py-28">
          <div className="ior-hero-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"><ArrowLeft size={16} /> Volver a IORed</Link>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-rose-300">IORed · Ingeniería y Tecnología</span>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">Ingeniería y servicios industriales.</h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Soluciones técnicas y tecnológicas para empresas e industrias. Documentación, relevamientos, soporte y herramientas digitales para organizar información y acompañar proyectos.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto-industrial" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-6 py-4 font-semibold text-white transition hover:bg-rose-600">Consultar por un servicio <ArrowUpRight size={17} /></a>
              <a href="#servicios" className="inline-flex min-h-13 items-center justify-center rounded-xl border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10">Ver áreas de trabajo</a>
            </div>
          </div>
        </section>

        <section id="servicios" className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">Servicios</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">Qué podemos hacer</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">Cada servicio se define según la necesidad, la información disponible y el alcance acordado. Estas son las áreas de trabajo.</p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {services.map(({ number, icon: Icon, title, intro, items }) => (
                <article key={number} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A2540] text-white"><Icon size={23} /></span>
                    <span className="text-sm font-semibold tabular-nums text-slate-300">{number}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-[#0A2540] sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{intro}</p>
                  <ul className="mt-6 space-y-3">
                    {items.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-[#E11D48]" />{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white px-5 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">Modalidad de trabajo</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">Cada necesidad, con un alcance claro.</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">El trabajo comienza por comprender el contexto, precisar qué hace falta resolver y establecer entregables y responsabilidades.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {workModes.map((mode) => <article key={mode.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"><h3 className="text-lg font-semibold text-[#0A2540]">{mode.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{mode.text}</p></article>)}
            </div>
            <div className="mt-10 rounded-2xl border-l-4 border-[#E11D48] bg-[#F8FAFC] p-6 sm:p-8">
              <h3 className="font-semibold text-[#0A2540]">Alcance y responsabilidad</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">IORed brinda servicios de relevamiento, análisis, documentación, desarrollo y soporte dentro de las competencias correspondientes. Las tareas que requieran firma, certificación, habilitación o ejecución reservada a profesionales o empresas habilitadas deberán ser realizadas por los responsables que correspondan.</p>
            </div>
          </div>
        </section>

        <section id="contacto-industrial" className="bg-[#071626] px-5 py-20 text-white md:px-8 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-300">Contacto</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">¿Tenés una necesidad técnica o un proyecto?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">Contame qué necesitás resolver. Podemos analizar el alcance y definir una modalidad de trabajo concreta.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="https://wa.me/5492657659689?text=Hola%2C%20quiero%20consultar%20por%20los%20servicios%20de%20Ingenier%C3%ADa%20y%20Servicios%20Industriales%20de%20IORed." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-6 py-4 font-semibold text-white transition hover:bg-rose-600">Consultar por WhatsApp <ArrowUpRight size={17} /></a>
              <a href="mailto:baigorriaen83@gmail.com?subject=Consulta%20servicios%20industriales%20IORed" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10">Enviar un email</a>
            </div>
            <p className="mt-7 text-sm text-slate-400">Villa Mercedes, San Luis · Argentina</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
