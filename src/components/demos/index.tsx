import type { DemoKey } from "@/content/types";
import { AnalyticsDemo } from "./AnalyticsDemo";
import { BulkDemo } from "./BulkDemo";
import { ProtectionDemo } from "./ProtectionDemo";
import { QrDemo } from "./QrDemo";
import { ShortenerDemo } from "./ShortenerDemo";
import { UtmBuilder } from "./UtmBuilder";

export function Demo({ name }: { name: DemoKey }) {
  switch (name) {
    case "shortener": return <ShortenerDemo />;
    case "utm": return <UtmBuilder />;
    case "qr": return <QrDemo />;
    case "analytics": return <AnalyticsDemo />;
    case "protection": return <ProtectionDemo />;
    case "bulk": return <BulkDemo />;
  }
}
