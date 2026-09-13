import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
  return (
    <section className="section shell error-page">
      <p className="eyebrow">404 / Connection not found</p>
      <h1>
        This path doesn’t
        <br />
        <span className="muted">lead to a system.</span>
      </h1>
      <p>The page may have moved, or the address may be incomplete.</p>
      <Link href="/work" className="button primary">
        Explore the work <ArrowUpRight size={18} />
      </Link>
      <Link href="/" className="text-link">
        Back to home
      </Link>
    </section>
  );
}
