import Image from "next/image";
import ActionLink from "@/components/ActionLink";
import ContactForm from "@/components/ContactForm";
import ProjectDiagram from "@/components/ProjectDiagram";
import WorkflowFigure from "@/components/WorkflowFigure";
import { cases } from "@/lib/cases";
import { discovery, site } from "@/lib/site";
import { examples, process, solutions } from "@/lib/studio";

export default function Home() {
  return (
    <>
      <section className="rf-hero rf-wrap" aria-labelledby="hero-title">
        <div className="rf-hero-context">
          <p>Estudio de tecnología para pymes</p>
          <p>Mérida, Yucatán</p>
        </div>
        <h1 id="hero-title">Menos trabajo manual.<br />Más negocio.</h1>
        <div className="rf-hero-grid">
          <div className="rf-hero-copy">
            <p className="rf-lead">Automatizamos tareas, conectamos tus sistemas y creamos sitios web para recibir y dar seguimiento a tus solicitudes.</p>
            <div className="rf-hero-actions">
              <ActionLink href="#contacto">{discovery.cta}</ActionLink>
              <p className="rf-caption">Llamada gratis de 20 a 30 min con Roberto Franco.</p>
              <ActionLink href="#soluciones" variant="text">Ver soluciones</ActionLink>
            </div>
          </div>
          <WorkflowFigure />
        </div>
      </section>

      <section className="rf-section rf-wrap rf-service-layout" id="soluciones" aria-labelledby="solutions-title">
        <h2 id="solutions-title">Qué podemos resolver</h2>
        <ul className="rf-services rf-plain-list" role="list">
          {solutions.map((solution) => (
            <li key={solution.service}>
              <div>
                <h3>{solution.outcome}</h3>
                <p className="rf-caption">{solution.service}</p>
              </div>
              <p>{solution.delivery}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rf-section rf-wrap" aria-labelledby="projects-title">
        <div className="rf-section-head rf-heading-row">
          <div>
            <h2 id="projects-title">Proyectos seleccionados</h2>
          </div>
          <ActionLink href="/casos" variant="text">Ver todos los proyectos</ActionLink>
        </div>
        <div className="rf-project-grid">
          {cases.slice(0, 2).map((project) => (
            <article key={project.slug}>
              {project.diagram && <ProjectDiagram kind={project.diagram} />}
              <p className="rf-caption">{project.classification}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ActionLink href={`/casos/${project.slug}`} variant="text">Cómo funciona {project.name}</ActionLink>
            </article>
          ))}
        </div>
      </section>

      <section className="rf-examples" aria-labelledby="examples-title">
        <div className="rf-wrap rf-section">
          <div className="rf-section-head">
            <h2 id="examples-title">Así se vería en tu negocio</h2>
            <p>Ejemplos ilustrativos</p>
          </div>
          <ul className="rf-example-list rf-plain-list" role="list">
            {examples.map((example) => (
              <li key={example.business}>
                <p className="rf-example-business">{example.business}</p>
                <h3>{example.title}</h3>
                <div>
                  {example.steps && (
                    <ol className="rf-example-steps">
                      {example.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                  <p>{example.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rf-method" aria-labelledby="method-title">
        <div className="rf-wrap rf-section">
          <h2 id="method-title">Cómo trabajamos</h2>
          <ol className="rf-method-list" role="list">
            {process.map((step, index) => (
              <li key={step.title}>
                <span className="rf-technical" aria-hidden="true">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rf-section rf-wrap rf-founder" id="sobre-mi" aria-labelledby="founder-title">
        <figure className="rf-portrait">
          <Image src="/avatar.png" alt="Retrato ilustrado de Roberto Franco" width={1024} height={1024} sizes="(max-width: 40rem) 80vw, 22rem" />
          <figcaption>Roberto Franco, fundador</figcaption>
        </figure>
        <div>
          <h2 id="founder-title">Tratas directamente conmigo</h2>
          <p className="rf-lead">Soy Roberto Franco, ingeniero de software y líder técnico. He trabajado en desarrollo de productos, sistemas de gestión de ingresos e integración de IA en procesos de ingeniería.</p>
          <p>Desde Mérida, trabajo contigo para entender el problema, explicar las opciones y construir una solución que tu equipo pueda operar.</p>
          <div className="rf-actions">
            <ActionLink href="/asesorias" variant="text">Conocer la asesoría técnica</ActionLink>
            <a className="rf-text-link" href="https://www.linkedin.com/in/robertofz/">Perfil en LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="rf-contact" id="contacto" aria-labelledby="contact-title">
        <div className="rf-wrap rf-section rf-contact-layout">
          <div>
            <h2 id="contact-title">{discovery.cta}</h2>
            <p className="rf-lead">En una llamada introductoria gratuita de 20 a 30 minutos revisamos cómo trabajas hoy y qué conviene mejorar primero.</p>
            <a className="rf-text-link" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
