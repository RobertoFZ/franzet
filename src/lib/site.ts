export const site = {
  name: "Franzet",
  founder: "Roberto Franco",
  url: "https://franzet.com",
  email: "roberto@franzet.com",
  description:
    "Estudio independiente de tecnología en Mérida. Automatización, sitios web y software a la medida para que las pymes atiendan mejor y reduzcan el trabajo manual.",
};

export const discovery = { cta: "Hablemos de tu negocio", href: "/#contacto" };

export const focusOptions = [
  { value: "agents", label: "Incorporar agentes a mi flujo" },
  { value: "review", label: "Revisar código y validaciones" },
  { value: "decision", label: "Resolver una decisión técnica" },
  { value: "team", label: "Trabajar con mi equipo" },
] as const;
export type AdvisoryFocus = (typeof focusOptions)[number]["value"];
export const advisory = {
  name: "Destraba tu proyecto",
  price: "$2,000",
  currency: "MXN",
  duration: "90 minutos",
};
export function advisoryHref(focus?: AdvisoryFocus) {
  return `/asesorias${focus ? `?tema=${focus}` : ""}#solicitud`;
}
