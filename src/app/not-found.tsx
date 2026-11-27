import ActionLink from "@/components/ActionLink";
export default function NotFound() {
  return (
    <section className="rf-page-intro rf-wrap rf-not-found">
      <h1>Página no encontrada</h1>
      <p className="rf-lead">
        La página que buscas no existe o cambió de dirección.
      </p>
      <div className="rf-actions">
        <ActionLink href="/">Volver al inicio</ActionLink>
        <ActionLink href="/#soluciones" variant="text">
          Explorar soluciones
        </ActionLink>
      </div>
    </section>
  );
}
