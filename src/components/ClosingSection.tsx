import ActionLink from "./ActionLink";
import { discovery } from "@/lib/site";
export default function ClosingSection() {
  return (
    <section className="rf-closing rf-wrap">
      <h2>¿Qué te gustaría mejorar?</h2>
      <p>Cuéntame cómo trabaja tu negocio en una llamada introductoria gratuita.</p>
      <ActionLink href={discovery.href}>{discovery.cta}</ActionLink>
    </section>
  );
}
