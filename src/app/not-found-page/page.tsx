import type { Metadata } from "next";
import NotFound from "../not-found";

/** Target of the proxy rewrite for unknown routes (served with HTTP 404). */
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFoundPage() {
  return <NotFound />;
}
