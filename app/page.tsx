import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ValueProposition from "@/components/ValueProposition";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import type { Metadata } from "next";
import HowWeWork from "@/components/HowWeWork";
import IndustrialBranch from "@/components/IndustrialBranch";

export const metadata: Metadata = {
  title: "IORed | Ingeniería y Tecnología",
  description:
    "IORed integra desarrollo de software, documentación técnica y soporte para entornos industriales. Servicios profesionales para empresas y proyectos.",
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IndustrialBranch />
        <Projects />
        <Services />
        <HowWeWork />
        <ValueProposition />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
