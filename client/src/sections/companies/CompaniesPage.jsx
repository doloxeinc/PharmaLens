import { useState, useMemo, useEffect } from "react";
import { useApiRows } from "../../api/client";
import { SearchIcon, ColsIcon, SortIcon, FilterIcon } from "../../components/Icons";
import {
  COMPANY_SUBTABS,
  COMPANY_ROWS_PER_PAGE_OPTIONS,
  COMPANY_YEAR_FALLBACK,
  COMPANY_STATEMENT_TYPES,
  COMPANY_COLUMNS,
  FINANCIAL_COLUMNS,
  BALANCE_COLUMNS,
  CASH_COLUMNS,
} from "./constants";
import CompanyCharts from "./CompanyCharts";
import CompanyProfile from "./CompanyProfile";

const metricClass = (value) => {
  if (!value || value === "—") return "metric-empty";
  return value.toString().trim().startsWith("-") ? "metric-neg" : "metric-pos";
};

const getCompanyYears = (rows) => {
  const years = Array.from(new Set(rows.flatMap(row => Object.keys(row.years || {}))));
  return years.length
    ? years.sort((a, b) => Number(b) - Number(a))
    : COMPANY_YEAR_FALLBACK;
};

const groupCompanyStatements = (statements) => {
  const grouped = new Map();
  statements.forEach(statement => {
    const name = statement.companyName || "";
    if (!grouped.has(name)) grouped.set(name, { companyName: name, currency: statement.currency || "", years: {} });
    grouped.get(name).years[String(statement.year || "")] = statement.metrics || {};
  });
  return Array.from(grouped.values()).filter(row => row.companyName);
};

const CompaniesPage = () => {
  const [activeSubTab, setActiveSubTab] = useState("Company");
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [loadedYears, setLoadedYears] = useState({});
  const [selectedCompany, setSelectedCompany] = useState(null);
  const apiCompanyRows = useApiRows("/companies/", { page_size: 100 });
  const apiStatementRows = useApiRows(
    "/companies/statements",
    { statement_type: COMPANY_STATEMENT_TYPES[activeSubTab], page_size: 100 },
  );
  const apiGroupedStatements = useMemo(() => groupCompanyStatements(apiStatementRows), [apiStatementRows]);

  const rows = activeSubTab === "Company" ? apiCompanyRows : apiGroupedStatements;
  const availableYears = activeSubTab === "Company" ? [] : getCompanyYears(rows);
  const activeYears = loadedYears[activeSubTab] || [];
  const q = search.toLowerCase();
  const filteredRows = rows.filter(row => !q || row.companyName.toLowerCase().includes(q) || row.currency?.toLowerCase().includes(q) || row.country?.toLowerCase().includes(q));
  const totalRows = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / rowsPerPage));
  const pagedRows = filteredRows.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const pageWindow = Array.from({ length: Math.min(5, totalPages) }, (_, i) => Math.max(1, Math.min(page - 2, Math.max(1, totalPages - 4))) + i);
  const yearColumns = activeSubTab === "Company Financials" ? FINANCIAL_COLUMNS : activeSubTab === "Balance Sheet" ? BALANCE_COLUMNS : CASH_COLUMNS;

  // Reset to first page when filters/subtab change. Defer the state update
  // to avoid synchronous setState inside the effect which can cause
  // cascading renders / linter warnings.
  useEffect(() => {
    if (page !== 1) {
      const id = setTimeout(() => setPage(1), 0);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSubTab, rowsPerPage, search]);

  const loadYear = (year) => setLoadedYears(current => ({
    ...current,
    [activeSubTab]: Array.from(new Set([...(current[activeSubTab] || []), year])),
  }));

  const openCompany = (companyName) => {
    const fullRow = apiCompanyRows.find(c => c.companyName === companyName);
    setSelectedCompany(fullRow || { companyName });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (selectedCompany) {
    return <CompanyProfile company={selectedCompany} onBack={() => { setSelectedCompany(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
  }

  const footer = (
    <div className="pagination">
      <span>Showing {(page - 1) * rowsPerPage + 1}-{Math.min(page * rowsPerPage, totalRows)} of {totalRows.toLocaleString()}</span>
      <div className="pag-btns">
        <select className="filter-select" value={rowsPerPage} onChange={event => setRowsPerPage(Number(event.target.value))} aria-label="Rows per page">
          {COMPANY_ROWS_PER_PAGE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
        <button className="pag-btn" disabled={page === 1} onClick={() => setPage(1)}>First</button>
        <button className="pag-btn" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
        {pageWindow.map(item => <button key={item} className={`pag-btn${item === page ? " active" : ""}`} onClick={() => setPage(item)}>{item}</button>)}
        <button className="pag-btn" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
        <button className="pag-btn" disabled={page === totalPages} onClick={() => setPage(totalPages)}>Last</button>
      </div>
    </div>
  );

  return (
    <div>
      <CompanyCharts activeSubTab={activeSubTab} />
      <div className="subtabs-bar" style={{ position: "static", top: "auto", padding: "0", marginBottom: "0", borderTop: "1px solid var(--gray-200)" }}>
        {COMPANY_SUBTABS.map(tab => <button key={tab} className={`stab${activeSubTab === tab ? " active" : ""}`} onClick={() => setActiveSubTab(tab)}>{tab}</button>)}
      </div>
      <div className="toolbar" style={{ marginTop: "1rem" }}>
        <div className="toolbar-info">Showing {(page - 1) * rowsPerPage + 1}-{Math.min(page * rowsPerPage, totalRows)} of <strong>{totalRows.toLocaleString()}</strong></div>
        <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search company..." value={search} onChange={event => setSearch(event.target.value)} /></div>
        <button className="btn-cols"><ColsIcon /> Columns</button>
        <select className="filter-select" value={rowsPerPage} onChange={event => setRowsPerPage(Number(event.target.value))} aria-label="Rows per page">
          {COMPANY_ROWS_PER_PAGE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
      <div className="table-container">
        <div className="table-scroll">
          {activeSubTab === "Company" ? (
            <table>
              <thead><tr>{COMPANY_COLUMNS.map(col => <th key={col.key}><div className="th-inner">{col.label}<div className="th-actions"><button className="th-btn"><SortIcon /></button><button className="th-btn"><FilterIcon /></button></div></div></th>)}</tr></thead>
              <tbody>{pagedRows.map((row, index) => <tr key={`${row.companyName}-${index}`}>{COMPANY_COLUMNS.map(col => col.key === "companyName" ? (
                <td key={col.key}><button className="drug-link" onClick={() => openCompany(row.companyName)}>{row.companyName}<span className="drug-link-arrow">↗</span></button></td>
              ) : <td key={col.key}>{row[col.key]}</td>)}</tr>)}</tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th rowSpan="2">Company Name</th>
                  <th rowSpan="2">Currency</th>
                  {availableYears.map(year => activeYears.includes(year) ? (
                    <th key={year} colSpan={yearColumns.length} className="year-head">▼ Year-{year}</th>
                  ) : (
                    <th key={year} className="year-head"><button className="year-load" onClick={() => loadYear(year)}>▶ Year-{year}<span>click to load</span></button></th>
                  ))}
                </tr>
                <tr>
                  {availableYears.map(year => activeYears.includes(year)
                    ? yearColumns.map(col => <th key={`${year}-${col.key}`}>{col.label}</th>)
                    : <th key={`${year}-placeholder`} style={{ color: "var(--gray-300)" }}> </th>)}
                </tr>
              </thead>
              <tbody>
                {pagedRows.map((row, rowIndex) => (
                  <tr key={`${row.companyName}-${rowIndex}`}>
                    <td style={{ fontWeight: 600 }}><button className="drug-link" onClick={() => openCompany(row.companyName)}>{row.companyName}<span className="drug-link-arrow">↗</span></button></td>
                    <td>{row.currency}</td>
                    {availableYears.map(year => activeYears.includes(year)
                      ? yearColumns.map(col => {
                          const value = row.years[year]?.[col.key] || "";
                          return <td key={`${year}-${col.key}`} className={metricClass(value)}>{value || "—"}</td>;
                        })
                      : <td key={`${year}-placeholder`} className="metric-empty">||||||||||||||||</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {footer}
      </div>
    </div>
  );
};

export default CompaniesPage;
