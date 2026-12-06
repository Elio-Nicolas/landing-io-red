"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, MapPin, MessageCircle, PawPrint, Plus, X } from "lucide-react";

const mibusImages = ["/MiBus-1.png", "/MiBus-2.png", "/MiBus-3.png"];

export default function Projects() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const changeImage = (step: number) => setCurrent((index) => (index + step + mibusImages.length) % mibusImages.length);

  return (
    <section id="projects" className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFC] py-24 md:py-32">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-rose-100/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-3xl">
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]"><span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" /> Ecosistema IORed</span>
          <h2 className="text-4xl font-bold tracking-tight text-[#0A2540] md:text-5xl">Ideas que se convierten en <span className="text-[#E11D48]">productos reales.</span></h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">Además de desarrollar software a medida, impulsamos soluciones propias para necesidades concretas de nuestra comunidad.</p>
        </div>

        <article className="group relative mb-8 overflow-hidden rounded-[28px] border border-[#173b5b] bg-[#0A2540] text-white shadow-xl shadow-slate-300/30">
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[42px] border-white/[0.04]" />
          <div className="grid items-center gap-8 p-7 md:grid-cols-[1.05fr_0.95fr] md:p-11">
            <div className="relative z-10">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Aplicación online
              </span>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-rose-300">Un producto IORed</p>
              <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">Agenda <span className="text-rose-400">IORed</span></h3>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                Tu agenda profesional, ordenada en un solo lugar. Administrá turnos, organizá tus horarios y prepará recordatorios para tus clientes sin depender de una agenda de papel.
              </p>
              <div className="mt-6 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
                <span className="flex items-center gap-2"><Check size={16} className="text-emerald-300" /> Turnos y calendario</span>
                <span className="flex items-center gap-2"><Check size={16} className="text-emerald-300" /> Datos de tus clientes</span>
                <span className="flex items-center gap-2"><Check size={16} className="text-emerald-300" /> Prevención de superposiciones</span>
                <span className="flex items-center gap-2"><Check size={16} className="text-emerald-300" /> Recordatorios por WhatsApp</span>
              </div>
              <a href="https://agenda-iored.vercel.app" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-950/25 transition hover:-translate-y-0.5 hover:bg-rose-600">
                Conocer Agenda IORed <ArrowUpRight size={17} />
              </a>
              <p className="mt-3 text-xs text-slate-400">Accedé desde la computadora o el celular.</p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-rose-500/20 via-sky-400/10 to-emerald-300/15 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#F8FAFC] p-4 text-[#0A2540] shadow-2xl sm:p-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E11D48] text-white"><CalendarDays size={19} /></span>
                    <div><strong className="block text-sm">Mi agenda</strong><span className="text-[10px] text-slate-500">Vista semanal</span></div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] font-semibold text-slate-500">Esta semana</span>
                </div>
                <div className="grid grid-cols-5 gap-2 py-4 text-center">
                  {["LUN","MAR","MIÉ","JUE","VIE"].map((day, index) => <div key={day}><span className="block text-[9px] font-bold tracking-wide text-slate-400">{day}</span><span className={`mx-auto mt-1 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${index === 2 ? "bg-[#E11D48] text-white" : "text-slate-600"}`}>{12 + index}</span></div>)}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
                    <span className="text-xs font-bold text-slate-500">09:00</span><span className="h-8 w-1 rounded-full bg-sky-400" /><div className="min-w-0 flex-1"><strong className="block truncate text-xs">Consulta</strong><span className="text-[10px] text-slate-500">Turno agendado</span></div><Check size={15} className="text-emerald-600" />
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50 p-3">
                    <span className="text-xs font-bold text-slate-500">11:00</span><span className="h-8 w-1 rounded-full bg-[#E11D48]" /><div className="min-w-0 flex-1"><strong className="block truncate text-xs">Sesión</strong><span className="text-[10px] text-slate-500">Recordatorio pendiente</span></div><MessageCircle size={15} className="text-[#E11D48]" />
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
                    <span className="text-xs font-bold text-slate-500">15:00</span><span className="h-8 w-1 rounded-full bg-emerald-400" /><div className="min-w-0 flex-1"><strong className="block truncate text-xs">Control</strong><span className="text-[10px] text-slate-500">Turno agendado</span></div><Clock3 size={15} className="text-slate-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2.5">
                  <span className="text-[10px] font-semibold text-slate-500">Tu semana, más organizada</span><span className="text-[10px] font-bold text-[#E11D48]">Agenda IORed</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-[#e9fbf4] via-[#f1fbff] to-[#d9f1ff] p-8">
              <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[30px] border-white/40" />
              <div className="relative flex items-center gap-4 rounded-3xl border border-white/80 bg-white/85 px-8 py-7 shadow-xl backdrop-blur-sm">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-white shadow-lg"><Plus size={44} strokeWidth={3} /></span>
                <div><span className="block text-3xl font-extrabold tracking-tight text-[#0A2540]">MiFarma</span><span className="text-sm font-medium text-slate-500">Farmacias de turno, más cerca.</span></div>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-bold text-[#0A2540]">MiFarma</h3><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Disponible online</span></div>
              <p className="leading-7 text-slate-600">Consultá las farmacias de turno en Villa Mercedes y San Luis desde una experiencia simple, rápida y pensada para el celular.</p>
              <a href="https://farmacias.iored.com.ar/" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 font-bold text-[#0A2540] transition hover:gap-3 hover:text-[#E11D48]">Explorar MiFarma <ArrowUpRight size={18} /></a>
            </div>
          </article>

          <article className="group flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-[#eaf8f4] via-[#f6fbf7] to-[#d8eee8] p-8">
              <div className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full border-[35px] border-white/40" />
              <div className="relative flex items-center gap-4 rounded-3xl border border-white/80 bg-white/85 px-8 py-7 shadow-xl backdrop-blur-sm">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#157b70] text-white shadow-lg"><PawPrint size={36} /></span>
                <div><span className="block text-3xl font-extrabold tracking-tight text-[#123f3d]">Mascotas<span className="text-[#159b85]">VM</span></span><span className="text-sm font-medium text-slate-500">Una comunidad para volver a casa.</span></div>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-bold text-[#0A2540]">MascotasVM</h3><span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">En desarrollo</span></div>
              <p className="leading-7 text-slate-600">Una plataforma comunitaria para publicar mascotas perdidas o encontradas, compartir avistamientos y ayudar a reunirlas con sus familias.</p>
              <a href="/mascotasvm" className="inline-flex w-fit items-center gap-2 font-bold text-[#0A2540] transition hover:gap-3 hover:text-[#E11D48]">Conocer el proyecto <ArrowUpRight size={18} /></a>
            </div>
          </article>

          <article className="group flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff1ec] via-[#fff8f5] to-[#ffe1d7] p-8">
              <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[30px] border-white/50" />
              <div className="relative flex items-center gap-5 rounded-3xl border border-white/90 bg-white/90 px-8 py-7 shadow-xl backdrop-blur-sm">
                <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md">
                  <Image src="/tu-tienda-vm.svg" alt="Logo de Tu Tienda VM" width={68} height={76} />
                </span>
                <div>
                  <span className="block text-3xl font-extrabold tracking-tight text-[#172D45]">Tu Tienda <span className="text-[#E04B2F]">VM</span></span>
                  <span className="text-sm font-medium text-slate-500">Tecnología y accesorios online.</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-[#0A2540]">Tu Tienda VM</h3>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Disponible online</span>
              </div>
              <p className="leading-7 text-slate-600">Tienda online de tecnología, accesorios, fotografía y gadgets. Explorá el catálogo y realizá tu compra de forma simple.</p>
              <a href="https://tienda.iored.com.ar" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 font-bold text-[#0A2540] transition hover:gap-3 hover:text-[#E04B2F]">Visitar Tu Tienda VM <ArrowUpRight size={18} /></a>
            </div>
          </article>

          <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-2">
            <div className="grid md:grid-cols-2">
              <button type="button" onClick={() => { setCurrent(0); setGalleryOpen(true); }} className="relative min-h-64 overflow-hidden bg-[#e9eff8] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E11D48]" aria-label="Abrir galería de MiBus">
                <Image src="/MiBus-1.png" alt="Vista de la aplicación MiBus" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-5 transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0A2540] shadow">Ver capturas</span>
              </button>
              <div className="flex flex-col justify-center gap-5 p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-3"><span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E11D48]"><MapPin size={15} /> Movilidad urbana</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Proyecto en desarrollo</span></div>
                <h3 className="text-3xl font-bold text-[#0A2540]">MiBus</h3>
                <p className="leading-7 text-slate-600">Una propuesta tecnológica para acercar información contextual del transporte público a los pasajeros y mejorar su experiencia de movilidad.</p>
                <button type="button" onClick={() => { setCurrent(0); setGalleryOpen(true); }} className="inline-flex w-fit items-center gap-2 font-bold text-[#0A2540] transition hover:gap-3 hover:text-[#E11D48]">Explorar capturas <ArrowUpRight size={18} /></button>
              </div>
            </div>
          </article>
        </div>
      </div>

      {galleryOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071626]/90 p-4" role="dialog" aria-modal="true" aria-label="Galería de MiBus" onClick={() => setGalleryOpen(false)}>
        <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
          <button type="button" onClick={() => setGalleryOpen(false)} aria-label="Cerrar galería" className="absolute -top-12 right-0 rounded-full p-2 text-white hover:bg-white/15"><X size={24} /></button>
          <div className="relative h-[55vh] min-h-64 max-h-[620px] overflow-hidden rounded-2xl bg-white"><Image src={mibusImages[current]} alt={`Captura ${current + 1} de MiBus`} fill sizes="(max-width: 768px) 100vw, 900px" className="object-contain" /></div>
          <div className="mt-5 flex items-center justify-between text-white"><button type="button" onClick={() => changeImage(-1)} aria-label="Captura anterior" className="rounded-full border border-white/30 p-3 hover:bg-white/15"><ChevronLeft size={22} /></button><span className="text-sm font-medium">MiBus · {current + 1} / {mibusImages.length}</span><button type="button" onClick={() => changeImage(1)} aria-label="Captura siguiente" className="rounded-full border border-white/30 p-3 hover:bg-white/15"><ChevronRight size={22} /></button></div>
        </div>
      </div>}
    </section>
  );
}
