export default function WorkflowFigure() {
  return (
    <figure className="rf-workflow">
      <figcaption>
        <strong>De mensaje a cita</strong>
        <span>Ejemplo ilustrativo</span>
      </figcaption>
      <ol className="rf-workflow-flow" role="list">
        <li className="rf-station">
          <span className="rf-technical">Entrada</span>
          <strong>WhatsApp o sitio web</strong>
        </li>
        <li className="rf-station">
          <span className="rf-technical">Registro</span>
          <strong>Servicio y horario</strong>
        </li>
        <li className="rf-station rf-workflow-confirmation">
          <span className="rf-technical">Si hay horario</span>
          <strong>Confirma y recuerda la cita</strong>
        </li>
        <li className="rf-station rf-workflow-branch">
          <span className="rf-technical">Si hay que revisar</span>
          <strong>Tu equipo la atiende</strong>
        </li>
      </ol>
    </figure>
  );
}
