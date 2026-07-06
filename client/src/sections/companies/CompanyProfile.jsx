import { useState, useCallback, useRef, useEffect } from "react";
import { useApiRows } from "../../api/client";
import { BuildingIcon } from "../../components/Icons";
import { COMPANY_PROFILE_TABS, FINANCIAL_COLUMNS, BALANCE_COLUMNS, CASH_COLUMNS } from "./constants";

const metricClass = (value) => {
  if (!value || value === "—") return "metric-empty";
  return value.toString().trim().startsWith("-") ? "metric-neg" : "metric-pos";
};

const StatementTable = ({ rows, columns, emptyIcon, emptyLabel }) => {
  const sortedRows = [...rows].sort((a, b) => (b.year || 0) - (a.year || 0));
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="profile-table">
        <thead>
          <tr>
            <th>Year</th>
            <th>Currency</th>
            {columns.map(col => <th key={col.key}>{col.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {sortedRows.length === 0 ? (
            <tr><td colSpan={columns.length + 2}><div className="empty-state"><div className="empty-icon">{emptyIcon}</div>{emptyLabel}</div></td></tr>
          ) : sortedRows.map((row, i) => (
            <tr key={`${row.year}-${i}`}>
              <td style={{ fontWeight: 500 }}>{row.year}</td>
              <td>{row.currency}</td>
              {columns.map(col => {
                const value = row.metrics?.[col.key] || "";
                return <td key={col.key} className={metricClass(value)}>{value || "—"}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CompanyProfile = ({ company, onBack }) => {
  const [activeTab, setActiveTab] = useState("sec-overview");
  const tabsBarRef = useRef(null);
  const tabsWrapperRef = useRef(null);
  const observerRef = useRef(null);
  const isClickScrolling = useRef(false);
  const clickScrollTimer = useRef(null);

  const financialRows = useApiRows("/companies/statements", { company_name: company.companyName, statement_type: "company_financials", page_size: 100 });
  const balanceRows = useApiRows("/companies/statements", { company_name: company.companyName, statement_type: "balance_sheet", page_size: 100 });
  const cashRows = useApiRows("/companies/statements", { company_name: company.companyName, statement_type: "cash_flow", page_size: 100 });

  const scrollTabIntoView = useCallback((tabId) => {
    const bar = tabsBarRef.current; if (!bar) return;
    const btn = bar.querySelector(`[data-tabid="${tabId}"]`); if (!btn) return;
    const tl = btn.offsetLeft, tw = btn.offsetWidth, bw = bar.clientWidth, bs = bar.scrollLeft;
    if (tl < bs + 16) bar.scrollTo({ left: tl - 16, behavior: "smooth" });
    else if (tl + tw > bs + bw - 16) bar.scrollTo({ left: tl + tw - bw + 16, behavior: "smooth" });
  }, []);

  const handleTabClick = useCallback((tabId) => {
    setActiveTab(tabId); scrollTabIntoView(tabId);
    const target = document.getElementById(tabId); const wrapper = tabsWrapperRef.current;
    if (!target || !wrapper) return;
    isClickScrolling.current = true; clearTimeout(clickScrollTimer.current);
    const tabsBottom = wrapper.getBoundingClientRect().bottom;
    const sectionTop = target.getBoundingClientRect().top;
    window.scrollBy({ top: sectionTop - tabsBottom - 2, behavior: "smooth" });
    clickScrollTimer.current = setTimeout(() => { isClickScrolling.current = false; }, 900);
  }, [scrollTabIntoView]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      if (isClickScrolling.current) return;
      entries.forEach((entry) => { if (entry.isIntersecting) { setActiveTab(entry.target.id); scrollTabIntoView(entry.target.id); } });
    }, { root: null, rootMargin: "-110px 0px -55% 0px", threshold: 0 });
    COMPANY_PROFILE_TABS.forEach(({ id }) => { const el = document.getElementById(id); if (el) observerRef.current.observe(el); });
    return () => { observerRef.current?.disconnect(); clearTimeout(clickScrollTimer.current); };
  }, [scrollTabIntoView]);

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb">
        <button onClick={onBack}>Company Database</button>
        <span className="crumb-sep">›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{company.companyName}</span>
      </div>
      <div className="profile-header">
        <div className="profile-avatar"><BuildingIcon /></div>
        <div className="profile-title">
          <div className="profile-drug-name">{company.companyName}</div>
          <div className="profile-subtitle">Entity: {company.entityType} &nbsp;|&nbsp; Business: {company.businessType} &nbsp;|&nbsp; Country: {company.country}</div>
          <div className="profile-badges">
            {company.entityType && <span className="pbadge pbadge-blue">{company.entityType}</span>}
            {company.businessType && <span className="pbadge pbadge-teal">{company.businessType}</span>}
            {company.country && <span className="pbadge pbadge-purple">{company.country}</span>}
          </div>
        </div>
      </div>
      <div className="profile-tabs-wrapper" ref={tabsWrapperRef}>
        <div className="profile-tabs" ref={tabsBarRef}>
          {COMPANY_PROFILE_TABS.map(t => (
            <button key={t.id} data-tabid={t.id} className={`ptab${activeTab === t.id ? " active" : ""}`} onClick={() => handleTabClick(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>
      <div className="profile-body">
        <div className="profile-section" id="sec-overview">
          <div className="section-title-row">
            <div className="section-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg></div>
            <span className="section-label">Overview</span>
          </div>
          <div className="info-grid">
            {[
              ["Entity Type", company.entityType],
              ["Business Type", company.businessType],
              ["Country", company.country],
              ["Employees", company.employees],
              ["Inc. Year", company.incYear],
              ["Market Cap", company.marketCap ? `$${Number(company.marketCap).toLocaleString()}` : "—"],
              ["Phone", company.phone],
              ["Email", company.email],
              ["Website", company.website],
            ].map(([l, v]) => (
              <div key={l} className="info-card"><div className="info-label">{l}</div><div className="info-value">{v || "—"}</div></div>
            ))}
          </div>
        </div>

        <div className="profile-section" id="sec-financials">
          <div className="section-title-row">
            <div className="section-icon teal"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg></div>
            <span className="section-label">Company Financials</span>
          </div>
          <StatementTable rows={financialRows} columns={FINANCIAL_COLUMNS} emptyIcon="📊" emptyLabel="No financial records found for this company." />
        </div>

        <div className="profile-section" id="sec-balance">
          <div className="section-title-row">
            <div className="section-icon amber"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><path d="M3 3v18h18M9 17V9m4 8V5m4 12v-6"/></svg></div>
            <span className="section-label">Balance Sheet</span>
          </div>
          <StatementTable rows={balanceRows} columns={BALANCE_COLUMNS} emptyIcon="⚖️" emptyLabel="No balance sheet records found for this company." />
        </div>

        <div className="profile-section" id="sec-cashflow">
          <div className="section-title-row">
            <div className="section-icon purple"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
            <span className="section-label">Cash Flow</span>
          </div>
          <StatementTable rows={cashRows} columns={CASH_COLUMNS} emptyIcon="💵" emptyLabel="No cash flow records found for this company." />
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
