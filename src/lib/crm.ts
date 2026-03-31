import fs from "fs";
import path from "path";
import type {
  Person,
  Organization,
  CrmEvent,
  MediaMention,
  PeopleFilter,
  OrgFilter,
  EventFilter,
  MediaFilter,
} from "@/types/crm";

const dataDir = path.join(process.cwd(), "content", "data", "crm");

function readJson<T>(filename: string): T[] {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T[];
}

export function getPeople(filter?: PeopleFilter): Person[] {
  const all = readJson<Person>("people.json");
  if (!filter) return all;
  return all.filter((p) => {
    if (filter.query) {
      const q = filter.query.toLowerCase();
      if (!p.nameHe.includes(filter.query) && !p.nameEn.toLowerCase().includes(q) && !p.role.includes(filter.query))
        return false;
    }
    if (filter.affiliation && p.affiliation !== filter.affiliation) return false;
    if (filter.party && p.party !== filter.party) return false;
    if (filter.tag && !p.tags.includes(filter.tag)) return false;
    return true;
  });
}

export function getPersonById(id: string): Person | undefined {
  const all = readJson<Person>("people.json");
  return all.find((p) => p.id === id);
}

export function getOrganizations(filter?: OrgFilter): Organization[] {
  const all = readJson<Organization>("organizations.json");
  if (!filter) return all;
  return all.filter((o) => {
    if (filter.query) {
      const q = filter.query.toLowerCase();
      if (!o.nameHe.includes(filter.query) && !o.nameEn.toLowerCase().includes(q)) return false;
    }
    if (filter.type && o.type !== filter.type) return false;
    if (filter.stream && o.stream !== filter.stream) return false;
    if (filter.stance && o.stance !== filter.stance) return false;
    return true;
  });
}

export function getOrgById(id: string): Organization | undefined {
  const all = readJson<Organization>("organizations.json");
  return all.find((o) => o.id === id);
}

export function getEvents(filter?: EventFilter): CrmEvent[] {
  const all = readJson<CrmEvent>("events.json");
  let results = all;
  if (filter) {
    results = all.filter((e) => {
      if (filter.query) {
        if (!e.titleHe.includes(filter.query) && !e.summary.includes(filter.query)) return false;
      }
      if (filter.category && e.category !== filter.category) return false;
      if (filter.significance && e.significance !== filter.significance) return false;
      const year = new Date(e.date).getFullYear();
      if (filter.yearFrom && year < filter.yearFrom) return false;
      if (filter.yearTo && year > filter.yearTo) return false;
      return true;
    });
  }
  return results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getEventById(id: string): CrmEvent | undefined {
  const all = readJson<CrmEvent>("events.json");
  return all.find((e) => e.id === id);
}

export function getMediaMentions(filter?: MediaFilter): MediaMention[] {
  const all = readJson<MediaMention>("media-mentions.json");
  if (!filter) return all.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return all
    .filter((m) => {
      if (filter.query) {
        if (!m.titleHe.includes(filter.query) && !m.summary.includes(filter.query)) return false;
      }
      if (filter.outlet && m.outlet !== filter.outlet) return false;
      if (filter.sentiment && m.sentiment !== filter.sentiment) return false;
      if (filter.language && m.language !== filter.language) return false;
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
