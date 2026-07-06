// ─── DRUG TABLE CONFIG ───────────────────────────────────────────────────────
export const DEVELOPMENT_COLUMNS = [
  { key: "drugName", label: "Drug Name" },
  { key: "company", label: "Company" },
  { key: "devCompany", label: "Dev. Company" },
  { key: "country", label: "Country" },
  { key: "brandName", label: "Brand Name" },
  { key: "indication", label: "Indication" },
  { key: "stage", label: "Stage" },
  { key: "specificPopulation", label: "Specific Population" },
  { key: "ageGroups", label: "Age Groups" },
  { key: "therapyLine", label: "Therapy Line" },
  { key: "approvalPath", label: "Approval Path" },
  { key: "approvalDate", label: "Approval Date" },
  { key: "dosageForm", label: "Dosage Form" },
  { key: "routeOfAdmin", label: "Route of Admin" },
];

export const buildDevelopmentProfile = (drugName, sourceRows = []) => {
  const rows = sourceRows.filter(row => row.drugName === drugName);
  const first = rows[0];
  return {
    id: `development-${drugName}`,
    drugName,
    brandName: first?.brandName || "—",
    company: first?.company || "—",
    devCompany: first?.devCompany || "—",
    indication: first?.indication || "—",
    stage: first?.stage || "—",
    countries: Array.from(new Set(rows.map(row => row.country).filter(Boolean))),
    indications: Array.from(new Set(rows.map(row => row.indication).filter(Boolean))),
    routes: Array.from(new Set(rows.map(row => row.routeOfAdmin).filter(Boolean))),
    developmentRows: rows,
  };
};

export const REVIEW_DESIGNATION_COLUMNS = [
  { key: "drugName", label: "Drug Name" },
  { key: "brandName", label: "Brand Name" },
  { key: "company", label: "Company" },
  { key: "designation", label: "Designation" },
  { key: "status", label: "Status" },
  { key: "designationDate", label: "Designation Date" },
  { key: "approvalDate", label: "Approval Date" },
  { key: "indication", label: "Indication" },
  { key: "pdufaDate", label: "PDUFA Date" },
];

export const buildReviewDesignationProfile = (drugName, sourceRows = []) => {
  const rows = sourceRows.filter(row => row.drugName === drugName);
  const first = rows[0];
  const approvedRows = rows.filter(row => row.status.includes("Approved"));
  return {
    id: `review-${drugName}`,
    drugName,
    brandName: first?.brandName || "—",
    company: first?.company || "—",
    indication: first?.indication || "—",
    status: approvedRows.length ? "Designated/Approved" : first?.status || "Designated",
    designationCount: rows.length,
    approvalCount: approvedRows.length,
    designations: Array.from(new Set(rows.map(row => row.designation))),
    indications: Array.from(new Set(rows.map(row => row.indication).filter(Boolean))),
    reviewRows: rows,
  };
};

export const DRUG_EXPIRY_COLUMNS = [
  { key: "drugName", label: "Drug Name" },
  { key: "brandName", label: "Brand Name" },
  { key: "country", label: "Country" },
  { key: "patentExpiry", label: "Patent Expiry" },
  { key: "patentNumber", label: "Patent Number" },
  { key: "patentType", label: "Patent Type" },
];

export const buildExpiryDrugProfile = (drugName, sourceRows = []) => {
  const rows = sourceRows.filter(row => row.drugName === drugName);
  const firstDatedRow = rows.find(row => row.patentExpiry) || rows[0];
  return {
    id: `expiry-${drugName}`,
    drugName,
    genericName: drugName,
    brandName: firstDatedRow?.brandName || "—",
    company: "Data not disclosed",
    devCompany: "Data not disclosed",
    country: firstDatedRow?.country || "—",
    indication: "Patent / expiry record",
    stage: "Patent record",
    moleculeNature: "Therapeutic candidate",
    target: "Not disclosed",
    mechanism: "Not disclosed",
    drugType: "Pipeline / IP record",
    innovation: "IP",
    firstInClass: false,
    technology: "Not disclosed",
    originator: "Data not disclosed",
    atc: "—",
    description: `${drugName} is shown in the Drug Expiry dataset with country-level patent records, patent numbers, expiry dates, and patent types captured from the source table.`,
    patentExpiry: firstDatedRow?.patentExpiry || "—",
    therapyArea: "Patent / Expiry",
    sales: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 },
    designations: ["Patent Record"],
    partner: "—",
    expiryRows: rows,
  };
};

export const SALES_FORECAST_YEARS = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027", "2028"];
export const SALES_FORECAST_COLUMNS = [
  { key: "drugName", label: "Drug Name" },
  { key: "company", label: "Company" },
  { key: "country", label: "Country" },
  { key: "brandName", label: "Brand Name" },
  { key: "keyTherapyArea", label: "Key Therapy Area" },
  { key: "patentExpiryDate", label: "Patent Expiry Date" },
  ...SALES_FORECAST_YEARS.map(year => ({ key: year, label: year })),
];

export const buildSalesForecastProfile = (drugName, sourceRows = []) => {
  const rows = sourceRows.filter(row => row.drugName === drugName);
  const first = rows[0] || {};
  return {
    drugName,
    company: first.company || "—",
    brandName: first.brandName || "—",
    keyTherapyArea: first.keyTherapyArea || "—",
    salesForecastRows: rows,
  };
};

export const DRUG_SUBTABS = ["Basic", "Development", "Review Designation", "Sales And Forecast", "Drug Expiry"];

export const DRUG_PROFILE_TABS = [
  { id: "sec-overview", label: "Overview" },
  { id: "sec-pipeline", label: "Drug Pipeline" },
  { id: "sec-regulatory", label: "Review Designations" },
  { id: "sec-partnering", label: "Partnering" },
  { id: "sec-sales", label: "Sales & Forecast" },
  { id: "sec-patents", label: "Patents / Expiry" },
  { id: "sec-supply", label: "Supply Chain" },
];

export const DRUG_COLUMNS = [
  { key: "drugName", label: "Drug Name" }, { key: "company", label: "Company" },
  { key: "devCompany", label: "Dev. Company" }, { key: "country", label: "Country" },
  { key: "brandName", label: "Brand Name" }, { key: "indication", label: "Indication" },
  { key: "stage", label: "Stage" }, { key: "moleculeNature", label: "Molecule Type" },
  { key: "therapyArea", label: "Therapy Area" }, { key: "innovation", label: "Innovation" },
];

export const DRUG_ROWS_PER_PAGE_OPTIONS = [10, 15, 25, 50, 100];
