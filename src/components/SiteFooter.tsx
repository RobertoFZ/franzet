import Link from "next/link";
import Brand from "./Brand";
import { site } from "@/lib/site";
export default function SiteFooter() {
  return (
    <footer className="rf-footer rf-wrap">
      <Brand />
      <p>Mérida, Yucatán</p>
      <div className="rf-footer-links">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href="https://www.linkedin.com/in/robertofz/">LinkedIn</a>
        <Link href="/#soluciones">Soluciones</Link>
        <Link href="/casos">Proyectos</Link>
        <Link href="/privacidad">Privacidad</Link>
      </div>
      <span>© {new Date().getFullYear()} Franzet</span>
    </footer>
  );
}
