import { getEconomyData } from "@/lib/charts";
import { EmploymentChart, PovertyChart } from "@/components/charts/EconomyChart";

export const metadata = { title: "כלכלה | אלמונית" };

export default function EconomyPage() {
  const data = getEconomyData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">כלכלה</h1>
        <p className="text-lg text-muted-foreground">
          תעסוקה, עוני, קצבאות ממשלתיות — המצב הכלכלי של הקהילה החרדית.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { stat: "52%", label: "תעסוקת גברים חרדים" },
          { stat: "78%", label: "תעסוקת נשים חרדיות" },
          { stat: "45%", label: "שיעור עוני חרדי" },
          { stat: "6.6", label: "ילדים בממוצע — עומס על הכנסה" },
        ].map(({ stat, label }) => (
          <div key={label} className="bg-white border border-border rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-brand-700">{stat}</div>
            <div className="text-xs text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <EmploymentChart data={data.employmentRates} />
        <PovertyChart data={data.povertyRates} />
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="font-bold text-yellow-900 mb-2">הקשר בין גיוס לכלכלה</h3>
        <p className="text-yellow-800 text-sm leading-relaxed">
          אחד הטיעונים המרכזיים בוויכוח על גיוס הוא כלכלי: אנשים שאינם משרתים בצבא יכולים לצאת לשוק העבודה מוקדם יותר.
          לעומת זאת, מבקרים טוענים שמודל הישיבה הכולל מעודד תלות בקצבאות ומרחיק גברים חרדים משוק העבודה.
          בינתיים, נשים חרדיות הן עמוד השדרה הכלכלי של משפחות רבות.
        </p>
      </div>
    </div>
  );
}
