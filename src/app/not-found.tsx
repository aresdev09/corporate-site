import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="on-dark relative isolate flex min-h-[70vh] items-center overflow-hidden bg-ink-900 text-paper">
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="glow-copper absolute -right-32 top-0 -z-10 h-[30rem] w-[30rem] opacity-50" aria-hidden="true" />
      <div className="wrap py-24 text-center">
        <p className="eyebrow eyebrow-plain justify-center">Error 404</p>
        <h1 className="display mx-auto mt-6 max-w-2xl text-[clamp(2.6rem,6vw,4.5rem)] text-paper">
          This page has moved on — <em className="italic text-copper-300">unlike our clients.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-[1.0625rem] leading-[1.75] text-paper/65">
          The page you were looking for doesn&apos;t exist or has been retired. Try one of the routes below, or head
          back to the homepage.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
            <ArrowRight />
          </Link>
          <Link href="/services" className="btn btn-secondary">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
