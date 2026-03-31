import Link from "next/link";
import { getPeople, getOrganizations, getEvents, getMediaMentions } from "@/lib/crm";

export const metadata = { title: "מאגר גורמים | אלמונית" };

export default function CrmHubPage() {
  const peopleCount = getPeople().length;
  const orgCount = getOrganizations().length;
  const eventCount = getEvents().length;
  const mediaCount = getMediaMentions().length;

  const cards = [
    {
      href: "/crm/people",
      title: "אנשי מפתח",
      desc: "פוליטיקאים, רבנים, פעילים ומשפטנים הקשורים לסוגייה.",
      count: peopleCount,
      icon: "👤",
    },
    {
      href: "/crm/organizations",
      title: "ארגונים",
      desc: "מפלגות, ישיבות, ארגוני אזרחי ורשויות ממשל.",
      count: orgCount,
      icon: "🏛️",
    },
    {
      href: "/crm/events",
      title: "ציר זמן",
      desc: "פסיקות, חקיקה, הפגנות ואירועים מרכזיים.",
      count: eventCount,
      icon: "📅",
    },
    {
      href: "/crm/media",
      title: "תקשורת",
      desc: "כתבות, ראיונות ותחקירים על הנושא.",
      count: mediaCount,
      icon: "📰",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">מאגר גורמים</h1>
        <p className="text-lg text-muted-foreground">
          מעקב אחר כל הגורמים הרלוונטיים לסוגיית החרדים — אנשים, ארגונים, אירועים ותקשורת.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="group">
            <div className="bg-white border-2 border-border rounded-xl p-6 hover:shadow-md hover:border-brand-200 transition-all h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{c.icon}</span>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-brand-700 transition-colors">
                    {c.title}
                  </h2>
                </div>
                <span className="text-2xl font-bold text-brand-500">{c.count}</span>
              </div>
              <p className="text-sm text-muted-foreground">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
