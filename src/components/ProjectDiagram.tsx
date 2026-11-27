export default function ProjectDiagram({ kind }: { kind: "dashboard" | "factory" }) {
  if (kind === "dashboard") {
    return (
      <figure className="rf-project-art rf-art-dashboard">
        <figcaption>Seguimiento del trabajo que coordina Robertito</figcaption>
        <ul className="rf-signal-flow" role="list">
          <li>Sesión</li><li>Tickets</li><li>Cambios</li>
        </ul>
        <p className="rf-flow-destination">Estado de las acciones</p>
      </figure>
    );
  }

  return (
    <figure className="rf-project-art rf-art-factory">
      <figcaption>Una tarea con un punto de aprobación</figcaption>
      <ol className="rf-factory-flow" role="list">
        <li>Alcance</li><li>Trabajo</li><li>Pruebas</li>
      </ol>
      <p className="rf-flow-destination">Una persona aprueba el avance</p>
    </figure>
  );
}
