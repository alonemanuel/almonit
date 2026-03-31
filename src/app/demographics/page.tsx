import { getDemographicsData } from "@/lib/charts";
import { PopulationGrowthChart } from "@/components/charts/PopulationGrowthChart";
import { FertilityRateChart } from "@/components/charts/FertilityRateChart";

export const metadata = { title: "דמוגרפיה | אלמונית" };

export default function DemographicsPage() {
  const data = getDemographicsData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">דמוגרפיה</h1>
        <p className="text-lg text-muted-foreground">
          גידול אוכלוסיית החרדים, שיעורי פריון, ותחזיות לעתיד.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { stat: "1.35 מיליון", label: "חרדים בישראל (2024)" },
          { stat: "14.8%", label: "מהאוכלוסייה" },
          { stat: "6.6", label: "ילדים בממוצע למשפחה" },
          { stat: "26%", label: "תחזית לשנת 2050" },
        ].map(({ stat, label }) => (
          <div key={label} className="bg-white border border-border rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-brand-700">{stat}</div>
            <div className="text-xs text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <PopulationGrowthChart data={data.populationGrowth} />
        <FertilityRateChart data={data.fertilityRate} />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-bold text-blue-900 mb-2">משמעויות דמוגרפיות</h3>
        <ul className="text-blue-800 text-sm space-y-2">
          <li>• לפי תחזיות הלמ&quot;ס, חרדים יהיו כרבע מהאוכלוסייה עד 2050.</li>
          <li>• כוח הצבעה חרדי גדל — מה שמחזק את כוחן של מפלגות חרדיות בכנסת.</li>
          <li>• הגידול מגביר לחץ על מערכות החינוך, הרווחה והבריאות.</li>
          <li>• שיעורי תעסוקה נמוכים יחסית מגבירים את עומס הביטוח הלאומי.</li>
        </ul>
      </div>
    </div>
  );
}
