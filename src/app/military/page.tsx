import { getMilitaryServiceData } from "@/lib/charts";
import { getArticlesBySection } from "@/lib/mdx";
import { YeshivaStudentsChart, DraftExemptionsChart } from "@/components/charts/MilitaryChart";
import Link from "next/link";
import { formatHebrewDate } from "@/lib/utils";

export const metadata = { title: "גיוס וצבא | אלמונית" };

export default function MilitaryPage() {
  const data = getMilitaryServiceData();
  const articles = getArticlesBySection("military");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">גיוס וצבא</h1>
        <p className="text-lg text-muted-foreground">
          המאבק על גיוס חרדים לצה&quot;ל — מהסדר בן גוריון של 1948 ועד פסיקת בג&quot;ץ 2024.
        </p>
      </div>

      {/* Key callout */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-10">
        <div className="font-bold text-red-900 mb-1">עדכון אחרון: יוני 2024</div>
        <p className="text-red-800 text-sm">
          בית המשפט העליון פסק פה אחד כי פטור הגיוס לחרדים בלתי חוקי. צה&quot;ל שלח צווי גיוס לאלפי בני ישיבות.
          <Link href="/crm/events" className="mr-2 font-semibold underline">לציר הזמן המלא ←</Link>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <YeshivaStudentsChart data={data.yeshivaStudents} />
        <DraftExemptionsChart data={data.draftExemptions} />
      </div>

      {/* Articles */}
      {articles.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-5">מאמרים וניתוחים</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            {articles.map((a) => (
              <Link key={a.slug} href={`/military/${a.slug}`} className="group block">
                <div className="bg-white border border-border rounded-xl p-5 hover:shadow-md hover:border-brand-200 transition-all h-full">
                  <h3 className="font-bold text-gray-900 group-hover:text-brand-700 mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{a.description}</p>
                  <div className="text-xs text-muted-foreground">{formatHebrewDate(a.date)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
