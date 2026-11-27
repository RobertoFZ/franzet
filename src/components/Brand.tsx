import Link from "next/link";
export default function Brand() {
  return (
    <Link href="/" className="rf-brand">
      <span className="rf-brand-mark" aria-hidden="true">
        rf<span>.</span>
      </span>
      <span>
        Franzet
      </span>
    </Link>
  );
}
