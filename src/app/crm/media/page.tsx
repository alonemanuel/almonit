import { getMediaMentions } from "@/lib/crm";
import { MediaMentionList } from "@/components/crm/MediaMentionList";

export const metadata = { title: "תקשורת | אלמונית" };

export default function MediaPage() {
  const mentions = getMediaMentions();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">כיסוי תקשורתי</h1>
        <p className="text-lg text-muted-foreground">
          כתבות, ראיונות ותחקירים מרכזיים בנושא החרדים.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {["critical", "supportive", "neutral"].map((s) => {
          const colorMap: Record<string, string> = {
            critical: "bg-red-100 text-red-700 border-red-200",
            supportive: "bg-green-100 text-green-700 border-green-200",
            neutral: "bg-gray-100 text-gray-600 border-gray-200",
          };
          const labelMap: Record<string, string> = {
            critical: "ביקורתי כלפי חרדים",
            supportive: "תומך בעמדה חרדית",
            neutral: "ניטרלי",
          };
          const count = mentions.filter((m) => m.sentiment === s).length;
          return (
            <span key={s} className={`text-xs px-3 py-1 rounded-full border ${colorMap[s]}`}>
              {labelMap[s]}: {count}
            </span>
          );
        })}
      </div>

      <MediaMentionList mentions={mentions} />
    </div>
  );
}
