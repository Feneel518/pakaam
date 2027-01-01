import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
    <link rel="stylesheet" href="/site/site.css" precedence="default" />
    <main className="flex min-h-screen flex-col items-start justify-center gap-6 bg-[#77C3AF] px-6 py-16 text-[#14251A] sm:px-[12vw]" style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/site/img/green.webp" width={900} height={734} alt="Painting of small green mangoes on a branch" className="w-full max-w-md" />
      <h1 className="text-5xl tracking-tight" style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 400 }}>We can’t find that page</h1>
      <p className="max-w-prose text-lg">The link may be old, or there may be a typing mistake in it.</p>
      {/* The home page is plain HTML, so this needs a full page load. */}
      <a href="/" className="rounded-full bg-[#14251A] px-7 py-4 font-semibold no-underline" style={{ color: "#FFF8E6" }}>Go to the mangoes</a>
    </main>
    </>
  );
}
