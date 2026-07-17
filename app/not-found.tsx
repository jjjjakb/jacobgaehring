import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-start justify-center pt-[var(--nav-h)]">
      <div className="container-site">
        <p className="display-hero text-[clamp(4rem,20vw,16rem)] text-graphite" aria-hidden>
          404
        </p>
        <h1 className="display-1 mt-4 text-3xl md:text-4xl">This page moved or doesn&rsquo;t exist.</h1>
        <p className="mt-4 max-w-md text-paper/70">
          The link may be from the old site. Try the work index, services, or insights — or start a
          project directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/work" className="btn btn-solid">
            View work
          </Link>
          <Link href="/" className="btn">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
