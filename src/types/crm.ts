export type Affiliation = "political" | "religious" | "activist" | "legal" | "academic" | "media";
export type OrgType = "political-party" | "yeshiva" | "ngo" | "government-body" | "court" | "media-outlet";
export type Stance = "against-conscription" | "for-conscription" | "neutral" | "partial";
export type EventCategory = "legal" | "political" | "social" | "economic" | "military" | "religious";
export type Significance = "critical" | "major" | "minor";
export type Sentiment = "critical" | "supportive" | "neutral";

export interface KeyQuote {
  quote: string;
  source: string;
  date: string;
}

export interface Person {
  id: string;
  slug: string;
  nameHe: string;
  nameEn: string;
  role: string;
  party?: string;
  affiliation: Affiliation;
  categories: string[];
  bio: string;
  position: string;
  keyQuotes?: KeyQuote[];
  linkedOrganizations?: string[];
  linkedEvents?: string[];
  mediaAppearances?: string[];
  imageUrl?: string;
  tags: string[];
  lastUpdated: string;
}

export interface Organization {
  id: string;
  slug: string;
  nameHe: string;
  nameEn: string;
  type: OrgType;
  stream?: string;
  founded?: string;
  description: string;
  stance: Stance;
  linkedPeople?: string[];
  linkedEvents?: string[];
  website?: string;
  logoUrl?: string;
  tags: string[];
  lastUpdated: string;
}

export interface EventSource {
  title: string;
  url?: string;
  type: "primary" | "secondary";
}

export interface CrmEvent {
  id: string;
  date: string;
  dateDisplay: string;
  titleHe: string;
  titleEn?: string;
  category: EventCategory;
  significance: Significance;
  summary: string;
  body?: string;
  linkedPeople?: string[];
  linkedOrganizations?: string[];
  linkedArticles?: string[];
  sources?: EventSource[];
  tags: string[];
  lastUpdated: string;
}

export interface MediaMention {
  id: string;
  date: string;
  titleHe: string;
  url?: string;
  outlet: string;
  outletType: "newspaper" | "tv" | "radio" | "online" | "podcast";
  language: "he" | "en" | "yi";
  author?: string;
  summary: string;
  sentiment: Sentiment;
  linkedPeople?: string[];
  linkedOrganizations?: string[];
  linkedEvents?: string[];
  tags: string[];
}

export interface PeopleFilter {
  query?: string;
  affiliation?: Affiliation;
  party?: string;
  tag?: string;
}

export interface OrgFilter {
  query?: string;
  type?: OrgType;
  stream?: string;
  stance?: Stance;
}

export interface EventFilter {
  query?: string;
  category?: EventCategory;
  significance?: Significance;
  yearFrom?: number;
  yearTo?: number;
}

export interface MediaFilter {
  query?: string;
  outlet?: string;
  sentiment?: Sentiment;
  language?: "he" | "en" | "yi";
}
