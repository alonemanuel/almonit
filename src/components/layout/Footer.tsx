export function Footer() {
  return (
    <footer className="bg-brand-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-3">אלמונית</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            מאגר ידע עצמאי על סוגיית החרדים בישראל. מידע, נתונים וניתוח — ללא אג&apos;נדה.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">נושאים</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li><a href="/military" className="hover:text-white transition-colors">גיוס וצבא</a></li>
            <li><a href="/policy" className="hover:text-white transition-colors">מדיניות וחקיקה</a></li>
            <li><a href="/demographics" className="hover:text-white transition-colors">דמוגרפיה</a></li>
            <li><a href="/economy" className="hover:text-white transition-colors">כלכלה</a></li>
            <li><a href="/education" className="hover:text-white transition-colors">חינוך</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">מאגר גורמים</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li><a href="/crm/people" className="hover:text-white transition-colors">אנשי מפתח</a></li>
            <li><a href="/crm/organizations" className="hover:text-white transition-colors">ארגונים</a></li>
            <li><a href="/crm/events" className="hover:text-white transition-colors">ציר זמן</a></li>
            <li><a href="/crm/media" className="hover:text-white transition-colors">תקשורת</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-700 text-center text-gray-400 text-xs py-4">
        © 2024 אלמונית. המידע מוצג לצרכי הסברה ולימוד בלבד.
      </div>
    </footer>
  );
}
