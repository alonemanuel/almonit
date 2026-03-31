import { getEducationData } from "@/lib/charts";
import { EducationCharts } from "./EducationCharts";

export const metadata = { title: "חינוך | אלמונית" };

export default function EducationPage() {
  const data = getEducationData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">חינוך</h1>
        <p className="text-lg text-muted-foreground">
          מערכת החינוך החרדית: מוסדות, תכנית לימודים, לימודי ליבה ובגרות.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { stat: "400,000+", label: "תלמידים במוסדות חרדיים" },
          { stat: "12%", label: "זכאות לבגרות — חרדים" },
          { stat: "72%", label: "זכאות לבגרות — חילונים" },
          { stat: "35%", label: "לומדים מתמטיקה (חרדים)" },
        ].map(({ stat, label }) => (
          <div key={label} className="bg-white border border-border rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-brand-700">{stat}</div>
            <div className="text-xs text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>

      <EducationCharts data={data} />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mt-8">
        <h3 className="font-bold text-amber-900 mb-2">לימודי ליבה — הוויכוח</h3>
        <p className="text-amber-800 text-sm leading-relaxed">
          רוב המוסדות החרדיים אינם מלמדים תכנית ליבה הכוללת מתמטיקה, אנגלית ומדעים ברמה הנדרשת לבגרות.
          המדינה מממנת את המוסדות הללו תוך מאבק מתמשך על חיוב בלימודי ליבה.
          הויכוח נוגע לאוטונומיה חינוכית אל מול השתלבות בחברה הישראלית.
        </p>
      </div>
    </div>
  );
}
