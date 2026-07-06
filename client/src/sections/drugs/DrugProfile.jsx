import { useState, useCallback, useRef, useEffect } from "react";
import { useApiRows } from "../../api/client";
import { DNAIcon, FlaskIcon } from "../../components/Icons";
import { getStageBadge, getDesigClass } from "../../components/helpers";
import {
  DRUG_PROFILE_TABS,
  SALES_FORECAST_YEARS,
} from "./constants";

export const DevelopmentProfile = ({ drug, onBack }) => (
  <div className="profile-page">
    <div className="profile-breadcrumb">
      <button onClick={onBack}>Drug Database</button>
      <span className="crumb-sep">›</span>
      <button onClick={onBack}>Development</button>
      <span className="crumb-sep">›</span>
      <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{drug.drugName}</span>
    </div>
    <div className="profile-header">
      <div className="profile-avatar"><DNAIcon /></div>
      <div className="profile-title">
        <div className="profile-drug-name">{drug.drugName} <span>· {drug.brandName}</span></div>
        <div className="profile-subtitle">{drug.company} | {drug.devCompany}</div>
        <div className="profile-badges">
          <span className="pbadge pbadge-teal">Development</span>
          <span className="pbadge pbadge-blue">{drug.stage}</span>
          <span className="pbadge pbadge-purple">{drug.developmentRows.length} Records</span>
        </div>
      </div>
      <div className="ph-meta">
        <div className="ph-meta-item"><div className="ph-meta-label">Countries</div><div className="ph-meta-val">{drug.countries.length}</div></div>
        <div className="ph-meta-item"><div className="ph-meta-label">Indications</div><div className="ph-meta-val">{drug.indications.length}</div></div>
        <div className="ph-meta-item"><div className="ph-meta-label">Routes</div><div className="ph-meta-val positive">{drug.routes.length}</div></div>
      </div>
    </div>
    <div className="profile-tabs-wrapper">
      <div className="profile-tabs">
        <button className="ptab active">Development</button>
      </div>
    </div>
    <div className="profile-body">
      <div className="profile-section">
        <div className="section-title-row">
          <div className="section-icon teal"><FlaskIcon /></div>
          <span className="section-label">Development Summary</span>
        </div>
        <div className="info-grid">
          <div className="info-card"><div className="info-label">Company</div><div className="info-value">{drug.company}</div></div>
          <div className="info-card"><div className="info-label">Dev. Company</div><div className="info-value">{drug.devCompany}</div></div>
          <div className="info-card"><div className="info-label">Brand Name</div><div className="info-value">{drug.brandName}</div></div>
          <div className="info-card"><div className="info-label">Primary Indication</div><div className="info-value">{drug.indication}</div></div>
        </div>
        <div className="tag-list">
          {drug.countries.slice(0, 8).map(country => <span key={country} className="tag">{country}</span>)}
          {drug.routes.map(route => <span key={route} className="tag" style={{ background: "var(--gray-100)", color: "var(--gray-600)", borderColor: "var(--gray-200)" }}>{route}</span>)}
        </div>
      </div>
      <div className="profile-section">
        <div className="section-title-row">
          <div className="section-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></div>
          <span className="section-label">Development Records</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="profile-table">
            <thead><tr><th>Country</th><th>Brand Name</th><th>Indication</th><th>Stage</th><th>Population</th><th>Age Groups</th><th>Approval Path</th><th>Approval Date</th><th>Route</th></tr></thead>
            <tbody>
              {drug.developmentRows.map((row, index) => (
                <tr key={`${row.country}-${row.indication}-${index}`}>
                  <td>{row.country}</td>
                  <td style={{ fontWeight: 500 }}>{row.brandName || "—"}</td>
                  <td style={{ whiteSpace: "normal", maxWidth: 220 }}>{row.indication}</td>
                  <td>{getStageBadge(row.stage)}</td>
                  <td style={{ whiteSpace: "normal", maxWidth: 220 }}>{row.specificPopulation || "—"}</td>
                  <td>{row.ageGroups || "—"}</td>
                  <td>{row.approvalPath || "—"}</td>
                  <td>{row.approvalDate || "—"}</td>
                  <td>{row.routeOfAdmin || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="profile-section">
        <div className="section-title-row">
          <div className="section-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg></div>
          <span className="section-label">Country Coverage</span>
        </div>
        <div className="mini-bars">
          {drug.countries.map(country => {
            const count = drug.developmentRows.filter(row => row.country === country).length;
            return (
              <div key={country} className="mini-bar-row">
                <span>{country}</span>
                <div className="mini-track"><div className="mini-fill" style={{ width: `${Math.max(18, (count / drug.developmentRows.length) * 100)}%` }} /></div>
                <strong>{count}</strong>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </div>
);

export const ReviewDesignationProfile = ({ drug, onBack }) => {
  const statusCounts = drug.reviewRows.reduce((acc, row) => {
    acc[row.status] = (acc[row.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb">
        <button onClick={onBack}>Drug Database</button>
        <span className="crumb-sep">›</span>
        <button onClick={onBack}>Review Designation</button>
        <span className="crumb-sep">›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{drug.drugName}</span>
      </div>
      <div className="profile-header">
        <div className="profile-avatar"><DNAIcon /></div>
        <div className="profile-title">
          <div className="profile-drug-name">{drug.drugName} <span>· {drug.brandName}</span></div>
          <div className="profile-subtitle">{drug.company} | {drug.indication}</div>
          <div className="profile-badges">
            <span className="pbadge pbadge-amber">Review Designation</span>
            <span className="pbadge pbadge-blue">{drug.status}</span>
            <span className="pbadge pbadge-purple">{drug.designationCount} Records</span>
          </div>
        </div>
        <div className="ph-meta">
          <div className="ph-meta-item"><div className="ph-meta-label">Designations</div><div className="ph-meta-val">{drug.designationCount}</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Approved</div><div className="ph-meta-val positive">{drug.approvalCount}</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Indications</div><div className="ph-meta-val">{drug.indications.length}</div></div>
        </div>
      </div>
      <div className="profile-tabs-wrapper">
        <div className="profile-tabs">
          <button className="ptab active">Review Designations</button>
        </div>
      </div>
      <div className="profile-body">
        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon amber"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg></div>
            <span className="section-label">Designation Summary</span>
          </div>
          <div className="info-grid">
            <div className="info-card"><div className="info-label">Company</div><div className="info-value">{drug.company}</div></div>
            <div className="info-card"><div className="info-label">Brand Name</div><div className="info-value">{drug.brandName}</div></div>
            <div className="info-card"><div className="info-label">Latest Status</div><div className="info-value">{drug.status}</div></div>
            <div className="info-card"><div className="info-label">Primary Indication</div><div className="info-value">{drug.indication}</div></div>
          </div>
          <div className="desig-list" style={{ marginBottom: "1.25rem" }}>
            {drug.designations.map(designation => <span key={designation} className={`desig-pill ${getDesigClass(designation)}`}>{designation}</span>)}
          </div>
          <div className="tag-list">
            {Object.entries(statusCounts).map(([status, count]) => <span key={status} className="tag">{status}: {count}</span>)}
          </div>
        </div>
        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></div>
            <span className="section-label">Designation Records</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="profile-table">
              <thead><tr><th>Designation</th><th>Status</th><th>Designation Date</th><th>Approval Date</th><th>PDUFA Date</th><th>Indication</th></tr></thead>
              <tbody>
                {drug.reviewRows.map((row, index) => (
                  <tr key={`${row.designation}-${row.designationDate}-${index}`}>
                    <td><span className={`desig-pill ${getDesigClass(row.designation)}`}>{row.designation}</span></td>
                    <td style={{ color: (row.status || "").includes("Approved") ? "var(--green)" : (row.status || "").includes("Withdrawn") ? "var(--red)" : "var(--blue)", fontSize: 11, fontWeight: 500 }}>{row.status}</td>
                    <td>{row.designationDate || "—"}</td>
                    <td>{row.approvalDate || "—"}</td>
                    <td>{row.pdufaDate || "—"}</td>
                    <td style={{ whiteSpace: "normal", maxWidth: 280 }}>{row.indication}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon teal"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg></div>
            <span className="section-label">Review Timeline</span>
          </div>
          <div className="mini-bars">
            {drug.reviewRows.map((row, index) => (
              <div key={`${row.designation}-${index}`} className="mini-bar-row">
                <span>{row.designationDate || row.approvalDate || row.pdufaDate || "—"}</span>
                <div className="mini-track"><div className="mini-fill" style={{ width: row.status.includes("Approved") ? "100%" : row.status.includes("Withdrawn") ? "45%" : "70%" }} /></div>
                <strong>{row.status}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PatentExpiryProfile = ({ drug, onBack }) => (
  <div className="profile-page">
    <div className="profile-breadcrumb">
      <button onClick={onBack}>Drug Database</button>
      <span className="crumb-sep">›</span>
      <button onClick={onBack}>Drug Expiry</button>
      <span className="crumb-sep">›</span>
      <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{drug.drugName}</span>
    </div>
    <div className="profile-header">
      <div className="profile-avatar"><DNAIcon /></div>
      <div className="profile-title">
        <div className="profile-drug-name">{drug.drugName}</div>
        <div className="profile-subtitle">Patent / expiry records</div>
        <div className="profile-badges">
          <span className="pbadge pbadge-purple">Patent / Expiry</span>
          <span className="pbadge pbadge-coral">IP</span>
        </div>
      </div>
    </div>
    <div className="profile-tabs-wrapper">
      <div className="profile-tabs">
        <button className="ptab active">Patents / Expiry</button>
      </div>
    </div>
    <div className="profile-body">
      <div className="profile-section" id="sec-patents">
        <div className="section-title-row">
          <div className="section-icon red"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>
          <span className="section-label">Patents / Expiry</span>
        </div>
        <table className="profile-table">
          <thead><tr><th>Geography</th><th>Patent Expiry</th><th>Patent Number</th><th>Patent Type</th></tr></thead>
          <tbody>
            {drug.expiryRows.map((row, i) => (
              <tr key={`${row.country}-${row.patentNumber}-${i}`}>
                <td>{row.country}</td>
                <td style={{ fontWeight: 500, color: "var(--amber)" }}>{row.patentExpiry || "—"}</td>
                <td>{row.patentNumber}</td>
                <td>{row.patentType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export const SalesForecastProfile = ({ drug, onBack }) => {
  const maxValue = Math.max(1, ...drug.salesForecastRows.flatMap(row => SALES_FORECAST_YEARS.map(year => row.sales[year] ?? 0)));
  const chartWidth = 760;
  const chartHeight = 260;
  const pad = 34;
  const colors = { "Global": "var(--blue)", "United States": "var(--green)", "Rest Of World": "var(--amber)" };
  const pointFor = (value, index) => {
    const x = pad + (index * (chartWidth - pad * 2)) / (SALES_FORECAST_YEARS.length - 1);
    const y = chartHeight - pad - (value / maxValue) * (chartHeight - pad * 2);
    return `${x},${y}`;
  };

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb">
        <button onClick={onBack}>Drug Database</button>
        <span className="crumb-sep">›</span>
        <button onClick={onBack}>Sales And Forecast</button>
        <span className="crumb-sep">›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{drug.drugName}</span>
      </div>
      <div className="profile-header">
        <div className="profile-avatar"><DNAIcon /></div>
        <div className="profile-title">
          <div className="profile-drug-name">{drug.drugName} <span>· {drug.brandName}</span></div>
          <div className="profile-subtitle">{drug.company} | {drug.keyTherapyArea}</div>
          <div className="profile-badges">
            <span className="pbadge pbadge-blue">Sales &amp; Forecast</span>
            <span className="pbadge pbadge-purple">2018-2028</span>
          </div>
        </div>
      </div>
      <div className="profile-tabs-wrapper">
        <div className="profile-tabs">
          <button className="ptab active">Sales &amp; Forecast</button>
        </div>
      </div>
      <div className="profile-body">
        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg></div>
            <span className="section-label">Sales &amp; Forecast</span>
          </div>
          <div className="info-grid">
            {drug.salesForecastRows.map(row => (
              <div key={row.country} className="info-card">
                <div className="info-label">{row.country}</div>
                <div className="info-value">${(row.sales["2028"] ?? 0).toFixed(2)}M</div>
              </div>
            ))}
          </div>
          <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
            <svg width={chartWidth} height={chartHeight} role="img" aria-label={`${drug.drugName} sales forecast chart`}>
              {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
                const y = chartHeight - pad - tick * (chartHeight - pad * 2);
                return <g key={tick}><line x1={pad} y1={y} x2={chartWidth - pad} y2={y} stroke="#E2E8F0" /><text x={0} y={y + 4} fontSize="10" fill="#64748B">${Math.round(maxValue * tick)}</text></g>;
              })}
              {SALES_FORECAST_YEARS.map((year, index) => {
                const x = pad + (index * (chartWidth - pad * 2)) / (SALES_FORECAST_YEARS.length - 1);
                return <text key={year} x={x - 10} y={chartHeight - 8} fontSize="10" fill="#64748B">{year}</text>;
              })}
              {drug.salesForecastRows.map(row => (
                <polyline key={row.country} fill="none" stroke={colors[row.country]} strokeWidth="3" points={SALES_FORECAST_YEARS.map((year, index) => pointFor(row.sales[year] ?? 0, index)).join(" ")} />
              ))}
              {drug.salesForecastRows.map(row => SALES_FORECAST_YEARS.map((year, index) => {
                const [x, y] = pointFor(row.sales[year] ?? 0, index).split(",").map(Number);
                return <circle key={`${row.country}-${year}`} cx={x} cy={y} r="3.5" fill={colors[row.country]} />;
              }))}
            </svg>
          </div>
          <div className="tag-list" style={{ marginBottom: "1.25rem" }}>
            {drug.salesForecastRows.map(row => <span key={row.country} className="tag" style={{ color: colors[row.country] }}>{row.country}</span>)}
          </div>
          <table className="profile-table">
            <thead><tr><th>Country</th>{SALES_FORECAST_YEARS.map(year => <th key={year}>{year}</th>)}</tr></thead>
            <tbody>
              {drug.salesForecastRows.map(row => (
                <tr key={row.country}>
                  <td>{row.country}</td>
                  {SALES_FORECAST_YEARS.map(year => <td key={year} style={{ color: Number(year) >= 2027 ? "var(--amber)" : "var(--green)", fontWeight: 500 }}>{(row.sales[year] ?? 0).toFixed(2)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const DrugProfile = ({ drug, onBack, initialSection = "sec-overview" }) => {
  const [activeTab, setActiveTab] = useState(initialSection);
  const tabsBarRef = useRef(null);
  const tabsWrapperRef = useRef(null);
  const observerRef = useRef(null);
  const isClickScrolling = useRef(false);
  const clickScrollTimer = useRef(null);
  const maxSales = Math.max(1, ...Object.values(drug.sales));
  const pipelineRows = useApiRows("/drug-data/development", { drug_name: drug.drugName, page_size: 100 });
  const regulatoryRows = useApiRows("/drug-data/review-designations", { drug_name: drug.drugName, page_size: 100 });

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
    DRUG_PROFILE_TABS.forEach(({ id }) => { const el = document.getElementById(id); if (el) observerRef.current.observe(el); });
    return () => { observerRef.current?.disconnect(); clearTimeout(clickScrollTimer.current); };
  }, [scrollTabIntoView]);

  useEffect(() => {
    if (initialSection === "sec-overview") return;
    const target = document.getElementById(initialSection);
    const wrapper = tabsWrapperRef.current;
    if (!target || !wrapper) return;
    const timer = setTimeout(() => {
      isClickScrolling.current = true;
      setActiveTab(initialSection);
      scrollTabIntoView(initialSection);
      const tabsBottom = wrapper.getBoundingClientRect().bottom;
      const sectionTop = target.getBoundingClientRect().top;
      window.scrollBy({ top: sectionTop - tabsBottom - 2, behavior: "smooth" });
      clickScrollTimer.current = setTimeout(() => { isClickScrolling.current = false; }, 900);
    }, 80);
    return () => clearTimeout(timer);
  }, [initialSection, scrollTabIntoView]);

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb">
        <button onClick={onBack}>Drug Database</button>
        <span className="crumb-sep">›</span>
        <button onClick={onBack}>Drug Expiry</button>
        <span className="crumb-sep">›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{drug.drugName}</span>
      </div>
      <div className="profile-header">
        <div className="profile-avatar"><DNAIcon /></div>
        <div className="profile-title">
          <div className="profile-drug-name">{drug.drugName} <span>· {drug.brandName}</span></div>
          <div className="profile-subtitle">Generic: {drug.genericName} &nbsp;|&nbsp; ATC: {drug.atc} &nbsp;|&nbsp; Originator: {drug.originator}</div>
          <div className="profile-badges">
            <span className="pbadge pbadge-blue">{drug.moleculeNature}</span>
            <span className="pbadge pbadge-teal">Approved &amp; Commercialized</span>
            {drug.firstInClass && <span className="pbadge pbadge-amber">First-In-Class</span>}
            <span className="pbadge pbadge-coral">{drug.innovation}</span>
            <span className="pbadge pbadge-purple">{drug.therapyArea}</span>
          </div>
        </div>
      </div>
      <div className="profile-tabs-wrapper" ref={tabsWrapperRef}>
        <div className="profile-tabs" ref={tabsBarRef}>
          {DRUG_PROFILE_TABS.map(t => (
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
            {[["Company", drug.company], ["Dev Company", drug.devCompany], ["Drug Type", drug.drugType], ["Molecule", drug.moleculeNature], ["Target", drug.target], ["Mechanism", drug.mechanism], ["Technology", drug.technology], ["Innovation", drug.innovation], ["Therapy Area", drug.therapyArea], ["Route", "Subcutaneous"], ["Highest Stage", drug.stage], ["ATC", drug.atc]].map(([l, v]) => (
              <div key={l} className="info-card"><div className="info-label">{l}</div><div className="info-value">{v}</div></div>
            ))}
          </div>
          <div className="section-heading">Description</div>
          <div className="desc-box">{drug.description}</div>
        </div>

        <div className="profile-section" id="sec-pipeline">
          <div className="section-title-row">
            <div className="section-icon teal"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg></div>
            <span className="section-label">Drug Pipeline</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="profile-table">
              <thead><tr><th>Company</th><th>Country</th><th>Brand Name</th><th>Indication</th><th>Stage</th><th>Population</th><th>Approval Date</th></tr></thead>
              <tbody>
                {pipelineRows.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><div className="empty-icon">💊</div>No pipeline records found for this drug.</div></td></tr>
                ) : pipelineRows.map((row, i) => (
                  <tr key={i}>
                    <td>{row.company}</td>
                    <td>{row.country}</td>
                    <td style={{ fontWeight: 500 }}>{row.brandName || "—"}</td>
                    <td>{row.indication}</td>
                    <td>{getStageBadge(row.stage)}</td>
                    <td style={{ maxWidth: 180, whiteSpace: "normal", fontSize: 11 }}>{row.specificPopulation || "—"}</td>
                    <td>{row.approvalDate || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="profile-section" id="sec-regulatory">
          <div className="section-title-row">
            <div className="section-icon amber"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg></div>
            <span className="section-label">Review Designations</span>
          </div>
          <div className="desig-list" style={{ marginBottom: "1.25rem" }}>
            {drug.designations.map(d => <span key={d} className={`desig-pill ${getDesigClass(d)}`}>{d}</span>)}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="profile-table">
              <thead><tr><th>Designation Type</th><th>Company</th><th>Status</th><th>Designation Date</th><th>Approval Date</th><th>Indication</th></tr></thead>
              <tbody>
                {regulatoryRows.length === 0 ? (
                  <tr><td colSpan={6}><div className="empty-state"><div className="empty-icon">🏷️</div>No designation records found for this drug.</div></td></tr>
                ) : regulatoryRows.map((row, i) => (
                  <tr key={i}>
                    <td><span className={`desig-pill ${getDesigClass(row.designation)}`}>{row.designation}</span></td>
                    <td>{row.company}</td>
                    <td style={{ color: (row.status || "").includes("Approved") ? "var(--green)" : (row.status || "").includes("Withdrawn") ? "var(--red)" : "var(--blue)", fontSize: 11, fontWeight: 500 }}>{row.status}</td>
                    <td>{row.designationDate || "—"}</td>
                    <td>{row.approvalDate || "—"}</td>
                    <td style={{ whiteSpace: "normal", maxWidth: 280 }}>{row.indication}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="profile-section" id="sec-partnering">
          <div className="section-title-row">
            <div className="section-icon purple"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
            <span className="section-label">Partnering</span>
          </div>
          <table className="profile-table">
            <thead><tr><th>Licensor</th><th>Licensee</th><th>Deal Type</th><th>Deal Date</th><th>Geography</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 500 }}>{drug.originator}</td><td>—</td><td>Originator</td><td>—</td><td>Global</td><td style={{ fontSize: 11, color: "var(--gray-500)" }}>Original developer / IP holder</td></tr>
              <tr><td style={{ fontWeight: 500 }}>{drug.company}</td><td>{drug.originator}</td><td>Development Partner</td><td>{drug.partner.includes("Nov 2007") ? "28-Nov-2007" : "—"}</td><td>Global</td><td style={{ fontSize: 11, color: "var(--gray-500)" }}>Co-development &amp; co-commercialization agreement</td></tr>
            </tbody>
          </table>
        </div>

        <div className="profile-section" id="sec-sales">
          <div className="section-title-row">
            <div className="section-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg></div>
            <span className="section-label">Sales &amp; Forecast</span>
          </div>
          <div className="section-heading" style={{ marginBottom: "1.25rem" }}>Annual Sales (USD Millions)</div>
          <div className="sales-bars">
            {Object.entries(drug.sales).map(([yr, val]) => {
              const pct = Math.round((val / maxSales) * 100);
              return (
                <div key={yr} className="sales-row">
                  <span className="sales-year">{yr}</span>
                  <div className="sales-bar-track"><div className="sales-bar-fill" style={{ width: `${pct}%` }}>{pct > 18 && <span className="sales-val">${val.toLocaleString()}M</span>}</div></div>
                  {pct <= 18 && <span className="sales-val-out">${val.toLocaleString()}M</span>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "1.5rem", fontSize: 11, color: "var(--gray-400)" }}>Source: Company filings. F = Forecast. Global figures.</div>
        </div>

        <div className="profile-section" id="sec-patents">
          <div className="section-title-row">
            <div className="section-icon red"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>
            <span className="section-label">Patents / Expiry</span>
          </div>
          <table className="profile-table">
            <thead><tr><th>Geography</th><th>Patent Expiry</th><th>Therapy Area</th><th>Biosimilar Risk</th><th>Notes</th></tr></thead>
            <tbody>
              {drug.expiryRows ? drug.expiryRows.map((row, i) => (
                <tr key={`${row.country}-${row.patentNumber}-${i}`}>
                  <td>{row.country}</td>
                  <td style={{ fontWeight: 500, color: "var(--amber)" }}>{row.patentExpiry || "—"}</td>
                  <td>{drug.therapyArea}</td>
                  <td><span style={{ color: row.patentType === "Active Ingredient" ? "var(--red)" : row.patentType === "Method of Use" ? "var(--amber)" : "var(--green)", fontWeight: 500, fontSize: 11 }}>{row.patentType === "Active Ingredient" ? "High" : row.patentType === "Method of Use" ? "Medium" : "Low–Medium"}</span></td>
                  <td style={{ fontSize: 11, color: "var(--gray-500)" }}>{row.patentNumber} · {row.patentType}</td>
                </tr>
              )) : (
                <>
                  <tr><td>United States</td><td style={{ fontWeight: 500, color: "var(--amber)" }}>{drug.patentExpiry}</td><td>{drug.therapyArea}</td><td><span style={{ color: "var(--red)", fontWeight: 500, fontSize: 11 }}>High (~2031+)</span></td><td style={{ fontSize: 11, color: "var(--gray-500)" }}>Primary composition patent; data exclusivity may extend</td></tr>
                  <tr><td>Europe</td><td style={{ fontWeight: 500, color: "var(--amber)" }}>~2031</td><td>{drug.therapyArea}</td><td><span style={{ color: "var(--amber)", fontWeight: 500, fontSize: 11 }}>Medium</span></td><td style={{ fontSize: 11, color: "var(--gray-500)" }}>Country-specific extensions possible via SPC</td></tr>
                  <tr><td>Rest of World</td><td style={{ fontWeight: 500, color: "var(--amber)" }}>~2031–2033</td><td>{drug.therapyArea}</td><td><span style={{ color: "var(--green)", fontWeight: 500, fontSize: 11 }}>Low–Medium</span></td><td style={{ fontSize: 11, color: "var(--gray-500)" }}>Country-specific patent landscapes apply</td></tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="profile-section" id="sec-supply">
          <div className="section-title-row">
            <div className="section-icon gray"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg></div>
            <span className="section-label">Supply Chain</span>
          </div>
          <table className="profile-table">
            <thead><tr><th>#</th><th>Stage</th><th>Details</th><th>Key Partners / Locations</th><th>Notes</th></tr></thead>
            <tbody>
              {[["1","Drug Substance Mfg","Biologic — recombinant mAb via CHO cell culture",`${drug.originator}; ${drug.company} Biologics (Framingham, MA; Frankfurt, DE)`,"VelocImmune platform"],["2","Drug Product / Fill-Finish","Pre-filled syringe & auto-injector fill-finish",`${drug.company} (France); CMOs in EU/Asia`,"Cold-chain 2–8°C required"],["3","Packaging & Labeling","Region-specific multi-language artwork",`Local ${drug.company} affiliates per market`,"South Africa uses alternate brand"],["4","Distribution","Refrigerated specialty pharmacy channel (US)","McKesson, AmerisourceBergen (US); EU wholesalers","Room temp ≤25°C for ≤14 days"],["5","Quality & Regulatory","cGMP; FDA, EMA, PMDA oversight",`Global QA/QC via ${drug.company} & ${drug.originator}`,"Batch release per region"]].map(row => (
                <tr key={row[0]}><td style={{ color: "var(--gray-300)", fontWeight: 500, width: 30 }}>{row[0]}</td><td style={{ fontWeight: 500 }}>{row[1]}</td><td style={{ fontSize: 11, whiteSpace: "normal", maxWidth: 200 }}>{row[2]}</td><td style={{ fontSize: 11, whiteSpace: "normal", maxWidth: 200, color: "var(--gray-500)" }}>{row[3]}</td><td style={{ fontSize: 11, color: "var(--gray-400)" }}>{row[4]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DrugProfile;
