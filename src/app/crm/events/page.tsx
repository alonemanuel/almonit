import { getEvents } from "@/lib/crm";
import { EventTimeline } from "@/components/crm/EventTimeline";

export const metadata = { title: "ציר זמן | אלמונית" };

export default function EventsPage() {
  const events = getEvents();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ציר זמן</h1>
        <p className="text-lg text-muted-foreground">
          כל האירועים המרכזיים בסוגיית החרדים — מ-1948 ועד היום.
        </p>
      </div>

      <div className="flex gap-4 mb-6 flex-wrap">
        {[
          { color: "bg-red-500", label: "אירוע קריטי" },
          { color: "bg-orange-400", label: "אירוע חשוב" },
          { color: "bg-blue-400", label: "אירוע משני" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            {label}
          </div>
        ))}
      </div>

      <EventTimeline events={events} />
    </div>
  );
}
