import type { Metadata } from "next";
import ActionLink from "@/components/ActionLink";
import ClosingSection from "@/components/ClosingSection";
import { cases } from "@/lib/cases";
export const metadata: Metadata = {
  title: "Casos y proyectos",
  description:
    "Panel de Robertito, Software Factory y Zinual: proyectos y decisiones de ingeniería de Roberto Franco.",
  alternates: { canonical: "/casos" },
};
export default function CasesPage() {
  return (
    <>
      <div className="rf-page-intro rf-wrap">
        <h1>Proyectos seleccionados</h1>
        <p className="rf-lead">
          Herramientas y pilotos para reunir información, coordinar tareas y desarrollar productos.
        </p>
      </div>
      <div className="rf-cases-list rf-wrap">
        {cases.map((project) => (
          <article key={project.slug} className="rf-case-row">
            <p className="rf-case-index">
              {project.classification}
            </p>
            <div>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
            </div>
            <ActionLink href={`/casos/${project.slug}`} variant="outline">
              Ver {project.name}
            </ActionLink>
          </article>
        ))}
      </div>
      <ClosingSection />
    </>
  );
}
