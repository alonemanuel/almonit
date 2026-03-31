import { getArticlesBySection } from "@/lib/mdx";
import { getEvents } from "@/lib/crm";
import { EventTimeline } from "@/components/crm/EventTimeline";
import Link from "next/link";
import { formatHebrewDate } from "@/lib/utils";

export const metadata = { title: "מדיניות וחקיקה | אלמונית" };

export default function PolicyPage() {
  const articles = getArticlesBySection("policy");
  const policyEvents = getEvents({ category: "legal" });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">מדיניות וחקיקה</h1>
        <p className="text-lg text-muted-foreground">
          מהסדר בן גוריון ועד פסיקות בג&quot;ץ — כל מה שחשוב בנושא החקיקה והמדיניות.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-5">ציר זמן — אירועים משפטיים</h2>
          <EventTimeline events={policyEvents} />
        </div>
        {articles.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-5">מאמרים</h2>
            <div className="space-y-4">
              {articles.map((a) => (
                <Link key={a.slug} href={`/policy/${a.slug}`} className="group block">
                  <div className="bg-white border border-border rounded-xl p-5 hover:shadow-md hover:border-brand-200 transition-all">
                    <h3 className="font-bold text-gray-900 group-hover:text-brand-700 mb-2">{a.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{a.description}</p>
                    <div className="text-xs text-muted-foreground">{formatHebrewDate(a.date)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
