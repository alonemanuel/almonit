import fs from "fs";
import path from "path";

const chartsDir = path.join(process.cwd(), "content", "data", "charts");

function readChartJson<T>(filename: string): T {
  const filePath = path.join(chartsDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export interface DemographicsData {
  populationGrowth: {
    title: string;
    source: string;
    unit: string;
    data: Array<{ year: number; percent: number }>;
    projections: Array<{ year: number; percent: number; projected: boolean }>;
  };
  fertilityRate: {
    title: string;
    source: string;
    data: Array<{ group: string; rate: number }>;
  };
}

export interface MilitaryServiceData {
  conscriptionRates: {
    title: string;
    source: string;
    data: Array<{ year: number; haredim: number; jewish: number; arab: number }>;
  };
  draftExemptions: {
    title: string;
    source: string;
    data: Array<{ category: string; count: number }>;
  };
  yeshivaStudents: {
    title: string;
    source: string;
    data: Array<{ year: number; count: number }>;
  };
}

export interface EconomyData {
  employmentRates: {
    title: string;
    source: string;
    data: Array<{ group: string; men: number; women: number }>;
  };
  povertyRates: {
    title: string;
    source: string;
    data: Array<{ group: string; rate: number }>;
  };
}

export interface EducationData {
  schoolEnrollment: {
    title: string;
    source: string;
    data: Array<{ system: string; students: number }>;
  };
  coreSubjects: {
    title: string;
    source: string;
    data: Array<{ subject: string; haredim: number; state: number }>;
  };
  bagrut: {
    title: string;
    source: string;
    data: Array<{ group: string; rate: number }>;
  };
}

export function getDemographicsData(): DemographicsData {
  return readChartJson<DemographicsData>("demographics.json");
}

export function getMilitaryServiceData(): MilitaryServiceData {
  return readChartJson<MilitaryServiceData>("military-service.json");
}

export function getEconomyData(): EconomyData {
  return readChartJson<EconomyData>("economy.json");
}

export function getEducationData(): EducationData {
  return readChartJson<EducationData>("education.json");
}
