import { Check, Minus } from "lucide-react";

/** Capability comparison from the prl.gg homepage ("From Simple Links to Smart Links"). */
const ROWS: [string, boolean][] = [
  ["Basic shortening", true],
  ["Custom slugs", false],
  ["QR codes", false],
  ["UTM tracking", false],
  ["Click analytics", false],
  ["Password protection", false],
  ["Link expiration", false],
  ["Campaign management", false],
  ["Bulk creation", false],
  ["Destination management", false],
];

export function ComparisonTable() {
  return (
    <figure>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
        <table className="w-full min-w-[420px] text-left text-sm">
          <caption className="sr-only">Capability comparison between a traditional URL shortener and PRL.gg</caption>
          <thead>
            <tr className="border-b border-line bg-offwhite">
              <th scope="col" className="p-4 font-semibold">Capability</th>
              <th scope="col" className="p-4 text-center font-semibold">Traditional URL shortener</th>
              <th scope="col" className="bg-forest-900 p-4 text-center font-semibold text-white">PRL.gg</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, basic]) => (
              <tr key={label} className="border-b border-line-soft last:border-0">
                <th scope="row" className="p-4 font-medium text-ink-900">{label}</th>
                <td className="p-4 text-center">
                  {basic ? <Check className="mx-auto size-5 text-ink-500" aria-label="Typically included" /> : <Minus className="mx-auto size-5 text-ink-400" aria-label="Typically not included" />}
                </td>
                <td className="bg-emerald-50/60 p-4 text-center"><Check className="mx-auto size-5 text-emerald-600" aria-label="Included in PRL.gg" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-xs text-ink-500">The comparison describes typical basic shortening tools in general terms, not any named product.</figcaption>
    </figure>
  );
}
