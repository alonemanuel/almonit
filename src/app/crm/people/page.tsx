import { getPeople } from "@/lib/crm";
import { PeopleList } from "./PeopleList";

export const metadata = { title: "אנשי מפתח | אלמונית" };

export default function PeoplePage() {
  const people = getPeople();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">אנשי מפתח</h1>
        <p className="text-lg text-muted-foreground">
          פוליטיקאים, רבנים, שופטים, פעילים וחוקרים הקשורים לסוגיית החרדים.
        </p>
      </div>

      <PeopleList people={people} />
    </div>
  );
}
