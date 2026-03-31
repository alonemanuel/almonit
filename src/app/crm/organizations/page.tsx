import { getOrganizations } from "@/lib/crm";
import { OrgList } from "./OrgList";

export const metadata = { title: "ארגונים | אלמונית" };

export default function OrganizationsPage() {
  const orgs = getOrganizations();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ארגונים</h1>
        <p className="text-lg text-muted-foreground">
          מפלגות, ישיבות, ארגוני חברה אזרחית, רשויות ממשל ובתי משפט.
        </p>
      </div>

      <OrgList orgs={orgs} />
    </div>
  );
}
