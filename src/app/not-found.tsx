import Link from "next/link";
import { TypeText } from "@/components/ui/TypeText";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="font-mono text-sm font-semibold text-gold-600">404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl"><TypeText text={"This Page Doesn't Exist"} /></h1>
      <p className="mt-4 max-w-md text-lg text-ink-500">The address may be mistyped, or the page may have moved. If you followed a short link, check it with the person who shared it.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/site-map" className="btn-ghost">Site Map</Link>
      </div>
    </section>
  );
}
