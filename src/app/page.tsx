import Link from "next/link";
import { getDemographicsData } from "@/lib/charts";
import { getEvents } from "@/lib/crm";
import { PopulationGrowthChart } from "@/components/charts/PopulationGrowthChart";
import { formatHebrewDate, CATEGORY_LABELS, SIGNIFICANCE_COLORS, cn } from "@/lib/utils";

const sections = [
  {
    href: "/military",
    icon: "🪖",
    title: "גיוס וצבא",
    desc: "פסיקת בג\"ץ, צווי גיוס, ומאבק שנות ה-2020 על שוויון הנטל הצבאי.",
    color: "border-red-200 hover:border-red-400",
    badge: "חם",
  },
  {
    href: "/policy",
    icon: "⚖️",
    title: "מדיניות וחקיקה",
    desc: "מהסדר בן גוריון ועד חוק טל ופסיקות בג\"ץ — ציר זמן של חקיקה ומדיניות.",
    color: "border-blue-200 hover:border-blue-400",
    badge: null,
  },
  {
    href: "/demographics",
    icon: "📊",
    title: "דמוגרפיה",
    desc: "גידול הקהילה, פריון, תחזיות לעתיד ומשמעויות אוכלוסייתיות.",
    color: "border-purple-200 hover:border-purple-400",
    badge: null,
  },
  {
    href: "/economy",
    icon: "💰",
    title: "כלכלה",
    desc: "תעסוקה, עוני, קצבאות, ותרומה לתל\"ג — הנתונים המלאים.",
    color: "border-green-200 hover:border-green-400",
    badge: null,
  },
  {
    href: "/education",
    icon: "📚",
    title: "חינוך",
    desc: "מערכת החינוך החרדית, לימודי ליבה, ובגרות — פערים ומגמות.",
    color: "border-yellow-200 hover:border-yellow-400",
    badge: null,
  },
  {
    href: "/crm",
    icon: "👥",
    title: "מאגר גורמים",
    desc: "אנשי מפתח, ארגונים, ציר אירועים ומעקב תקשורתי.",
    color: "border-gray-200 hover:border-gray-400",
    badge: null,
  },
];

export default async function HomePage() {
  const demog = getDemographicsData();
  const recentEvents = getEvents().slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-900 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            סוגיית החרדים בישראל
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto leading-relaxed">
            מאגר ידע עצמאי: נתונים, ניתוח ותיעוד — על גיוס, מדיניות, כלכלה, חינוך ודמוגרפיה.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link
              href="/military"
              className="bg-white text-brand-900 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              גיוס וצבא ←
            </Link>
            <Link
              href="/crm/events"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-700 transition-colors"
            >
              ציר זמן
            </Link>
          </div>
        </div>
      </section>

      {/* Key stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { stat: "14.8%", label: "מהאוכלוסייה — חרדים" },
            { stat: "66,000", label: "בעלי דחיית גיוס (2024)" },
            { stat: "6.6", label: "ילדים בממוצע למשפחה" },
            { stat: "45%", label: "שיעור עוני בקהילה החרדית" },
          ].map(({ stat, label }) => (
            <div key={label} className="bg-white border border-border rounded-xl p-4 text-center shadow-sm">
              <div className="text-3xl font-bold text-brand-700">{stat}</div>
              <div className="text-xs text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <PopulationGrowthChart data={demog.populationGrowth} />
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">אירועים אחרונים</h2>
            {recentEvents.map((e) => (
              <Link key={e.id} href="/crm/events" className="block">
                <div className="bg-white border border-border rounded-xl p-4 hover:shadow-sm hover:border-brand-200 transition-all flex gap-3">
                  <div className={cn("w-3 h-3 rounded-full mt-1.5 shrink-0", SIGNIFICANCE_COLORS[e.significance])} />
                  <div>
                    <div className="font-medium text-sm text-gray-900">{e.titleHe}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {formatHebrewDate(e.date)} · {CATEGORY_LABELS[e.category]}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
            <Link href="/crm/events" className="text-brand-500 text-sm hover:underline block">
              כל האירועים ←
            </Link>
          </div>
        </div>

        {/* Section cards */}
        <h2 className="text-2xl font-bold text-gray-900 mb-5">כל הנושאים</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="group">
              <div
                className={cn(
                  "bg-white border-2 rounded-xl p-5 h-full transition-all hover:shadow-md",
                  s.color
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{s.icon}</span>
                  <h3 className="font-bold text-gray-900 group-hover:text-brand-700 transition-colors">
                    {s.title}
                  </h3>
                  {s.badge && (
                    <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">
                      {s.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
