export const COMPANY_SUBTABS = ["Company", "Company Financials", "Balance Sheet", "Cash Flow"];
export const COMPANY_ROWS_PER_PAGE_OPTIONS = [10, 15, 25, 50, 100];
export const COMPANY_YEAR_FALLBACK = ["2025", "2022", "2021"];
export const COMPANY_STATEMENT_TYPES = {
  "Company Financials": "company_financials",
  "Balance Sheet": "balance_sheet",
  "Cash Flow": "cash_flow",
};

export const COMPANY_COLUMNS = [
  { key: "companyName", label: "Company Name" },
  { key: "entityType", label: "Entity Type" },
  { key: "businessType", label: "Business Type" },
  { key: "country", label: "Country" },
  { key: "employees", label: "Employees" },
  { key: "incYear", label: "Inc. Year" },
  { key: "marketCap", label: "Market Cap" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
  { key: "website", label: "Website" },
];

export const FINANCIAL_COLUMNS = [
  { key: "annRev", label: "Ann. Rev." }, { key: "costRev", label: "Cost Rev." }, { key: "sga", label: "SG&A" }, { key: "rd", label: "R&D" },
  { key: "otherExp", label: "Other Exp." }, { key: "totalOpExp", label: "Tot. Op. Exp." }, { key: "opInc", label: "Op. Inc." },
  { key: "othInc", label: "Oth. Inc." }, { key: "preTaxInc", label: "Pre-Tax Inc." }, { key: "netInc", label: "Net Inc." },
  { key: "eps", label: "EPS" }, { key: "basicShr", label: "Basic Shr." }, { key: "dilShr", label: "Dil. Shr." },
];

export const BALANCE_COLUMNS = [
  { key: "curAssets", label: "Cur. Assets" }, { key: "totAssets", label: "Tot. Assets" }, { key: "cash", label: "Cash" }, { key: "cashEquiv", label: "Cash Equiv." },
  { key: "goodwill", label: "Goodwill" }, { key: "curLiab", label: "Cur. Liab." }, { key: "totLiab", label: "Tot. Liab." }, { key: "ltDebt", label: "LT Debt" },
  { key: "taxLiab", label: "Tax Liab." }, { key: "ltTaxLiab", label: "LT Tax Liab." }, { key: "totEquity", label: "Tot. Equity" }, { key: "liabEq", label: "Liab.+Eq." },
];

export const CASH_COLUMNS = [
  { key: "depAmort", label: "Dep. & Amort." }, { key: "defTax", label: "Def. Tax" }, { key: "debtRepay", label: "Debt Repay." }, { key: "dividends", label: "Dividends" },
  { key: "cashEoy", label: "Cash EOY" }, { key: "invCash", label: "Inv. Cash" }, { key: "ppePurch", label: "PP&E Purch." }, { key: "ppeDa", label: "PP&E D&A" },
  { key: "ppeGross", label: "PP&E Gross" }, { key: "stockRepurch", label: "Stock Repurch." }, { key: "repurchRem", label: "Repurch. Rem." },
];

export const COMPANY_PROFILE_TABS = [
  { id: "sec-overview", label: "Overview" },
  { id: "sec-financials", label: "Company Financials" },
  { id: "sec-balance", label: "Balance Sheet" },
  { id: "sec-cashflow", label: "Cash Flow" },
];
