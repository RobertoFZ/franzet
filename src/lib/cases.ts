export const cases = [
  {
    slug: "robertito-dashboard",
    name: "Panel de Robertito",
    category: "Seguimiento del trabajo con agentes",
    classification: "Proyecto personal",
    description:
      "Reúne en un solo lugar el estado de las acciones que coordina Robertito, un agente que organiza el trabajo de otros agentes.",
    diagram: "dashboard",
    sections: [
      {
        label: "El problema",
        title: "Seguir el trabajo que coordina Robertito",
        text: "Robertito es un agente Hermes que orquesta el trabajo de otros agentes. Como el avance queda repartido entre sesiones, tareas y revisiones de código, el panel reúne esas señales para saber qué está en curso y qué requiere atención.",
      },
      {
        label: "Las decisiones",
        title: "Conectar sin inventar estados.",
        text: "El proyecto integra sesiones de Paseo, información de Linear y revisiones de GitHub. Distingue datos disponibles, errores y estados desconocidos, y mantiene una vista separada para operaciones de Factory.",
      },
      {
        label: "Lo que podemos trabajar",
        title: "Un panel para dar seguimiento a pedidos",
        text: "Una distribuidora podría usar el mismo patrón para consultar pedidos, pagos y entregas desde una sola vista. El panel mostraría de qué sistema viene cada dato.",
      },
    ],
  },
  {
    slug: "software-factory",
    name: "Software Factory",
    category: "Flujos supervisados con IA",
    classification: "Piloto interno de ingeniería",
    description:
      "Coordina tareas de ingeniería con validaciones y aprobaciones antes de pasar al siguiente paso.",
    diagram: "factory",
    sections: [
      {
        label: "El problema",
        title: "Delegar una tarea con alcance claro.",
        text: "Trabajar con agentes requiere definir qué pueden hacer, qué contexto necesitan y qué debe verificarse antes de continuar.",
      },
      {
        label: "Las decisiones",
        title: "Supervisión en cada decisión importante.",
        text: "El flujo conserva registros de ejecución, revisiones y validaciones. Los pilotos supervisados permiten observar sus límites y diseñar recuperación cuando una etapa no termina como se esperaba.",
      },
      {
        label: "Lo que podemos trabajar",
        title: "Aprobaciones en un proceso comercial",
        text: "Un negocio podría aplicar el mismo patrón para preparar cotizaciones, detectar datos faltantes y pedir aprobación antes de enviarlas.",
      },
    ],
  },
  {
    slug: "zinual",
    name: "Zinual",
    category: "Desarrollo de producto",
    classification: "Proyecto de producto",
    description:
      "Una aplicación de gestión financiera para organizar presupuestos, deudas y gastos.",
    diagram: null,
    sections: [
      {
        label: "El producto",
        title: "Construir alrededor de un problema.",
        text: "Zinual reúne herramientas de organización financiera en una aplicación web. Su alcance parte de tareas concretas de organización del dinero.",
      },
      {
        label: "Lo que podemos trabajar",
        title: "Una aplicación para tu equipo",
        text: "El mismo enfoque puede aplicarse a una herramienta interna que ayude a registrar y consultar gastos por proyecto.",
      },
    ],
  },
] as const;
