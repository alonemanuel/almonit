import type { CrmEvent } from "@/types/crm";
import { SIGNIFICANCE_COLORS, CATEGORY_LABELS, formatHebrewDate, cn } from "@/lib/utils";

interface Props {
  events: CrmEvent[];
}

export function EventTimeline({ events }: Props) {
  // Group by year
  const grouped: Record<number, CrmEvent[]> = {};
  for (const e of events) {
    const year = new Date(e.date).getFullYear();
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(e);
  }
  const years = Object.keys(grouped).map(Number).sort((a, b) => b - a);

  return (
    <div className="relative">
      {years.map((year) => (
        <div key={year} className="mb-8">
          <div className="sticky top-20 z-10 bg-background py-1">
            <span className="inline-block bg-brand-900 text-white text-sm font-bold px-4 py-1 rounded-full">
              {year}
            </span>
          </div>
          <div className="mt-3 space-y-3 pr-4 border-r-2 border-brand-200 mr-4">
            {grouped[year].map((event) => (
              <div
                key={event.id}
                className="relative bg-white border border-border rounded-xl p-4 hover:shadow-sm hover:border-brand-200 transition-all"
              >
                {/* significance dot */}
                <div
                  className={cn(
                    "absolute -right-[13px] top-5 w-5 h-5 rounded-full border-2 border-white",
                    SIGNIFICANCE_COLORS[event.significance]
                  )}
                />
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm leading-snug">
                    {event.titleHe}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatHebrewDate(event.date)}
                  </span>
                </div>
                <div className="flex gap-1.5 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    {CATEGORY_LABELS[event.category]}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{event.summary}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
