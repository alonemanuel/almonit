import type { MediaMention } from "@/types/crm";
import { SENTIMENT_LABELS, SENTIMENT_COLORS, formatHebrewDate, cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const OUTLET_TYPE_LABELS: Record<string, string> = {
  newspaper: "עיתון",
  tv: "טלוויזיה",
  radio: "רדיו",
  online: "אונליין",
  podcast: "פודקאסט",
};

interface Props {
  mentions: MediaMention[];
}

export function MediaMentionList({ mentions }: Props) {
  return (
    <div className="space-y-3">
      {mentions.map((m) => (
        <div key={m.id} className="bg-white border border-border rounded-xl p-4 hover:shadow-sm transition-all">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1 min-w-0">
              {m.url ? (
                <a
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gray-900 hover:text-brand-700 transition-colors text-sm flex items-start gap-1.5"
                >
                  {m.titleHe}
                  <ExternalLink size={12} className="mt-1 shrink-0 text-muted-foreground" />
                </a>
              ) : (
                <h3 className="font-semibold text-gray-900 text-sm">{m.titleHe}</h3>
              )}
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span className="font-medium text-gray-700">{m.outlet}</span>
                <span>·</span>
                <span>{OUTLET_TYPE_LABELS[m.outletType]}</span>
                {m.author && (
                  <>
                    <span>·</span>
                    <span>{m.author}</span>
                  </>
                )}
                <span>·</span>
                <span>{formatHebrewDate(m.date)}</span>
              </div>
            </div>
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium shrink-0", SENTIMENT_COLORS[m.sentiment])}>
              {SENTIMENT_LABELS[m.sentiment]}
            </span>
          </div>
          <p className="text-sm text-gray-600">{m.summary}</p>
          {m.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {m.tags.map((tag) => (
                <span key={tag} className="text-xs px-1.5 py-0.5 bg-gray-50 text-gray-500 rounded border border-gray-100">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
