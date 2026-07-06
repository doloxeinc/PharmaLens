import { useState, useMemo } from "react";
import { useApiRows } from "../../api/client";
import { SearchIcon, PinIcon, FlaskIcon } from "../../components/Icons";

export const CountryProfile = ({ country, onBack }) => {
  const maxDiseasePatients = Math.max(...country.topDiseases.map(d => d.patients));
  return (
    <div className="profile-page">
      <div className="profile-breadcrumb"><button onClick={onBack}>Country View</button><span className="crumb-sep">›</span><span>{country.name}</span></div>
      <div className="profile-header">
        <div className="profile-avatar" style={{ fontSize: 34 }}>{country.flag}</div>
        <div className="profile-title">
          <div className="ph-nct">{country.region} · {country.regulatorFull}</div>
          <div className="profile-drug-name">{country.name}</div>
          <div className="profile-subtitle">{country.marketAccess}</div>
          <div className="profile-badges">
            <span className="pbadge pbadge-blue">{country.regulator}</span>
            <span className="pbadge pbadge-teal">{country.currency}</span>
            <span className="pbadge pbadge-amber">+{country.cagr}% CAGR</span>
          </div>
        </div>
        <div className="ph-meta">
          <div className="ph-meta-item"><div className="ph-meta-label">Market 2024</div><div className="ph-meta-val">${country.marketSize2024}B</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Active Trials</div><div className="ph-meta-val positive">{country.activeTrials.toLocaleString()}</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Access Score</div><div className="ph-meta-val">{country.patientAccessScore}/10</div></div>
        </div>
      </div>
      <div className="profile-body" style={{ borderTop: "1px solid var(--gray-200)", borderRadius: "var(--radius-lg)" }}>
        <section className="profile-section">
          <div className="section-title-row"><div className="section-icon blue"><PinIcon /></div><div className="section-label">Country Overview</div></div>
          <div className="info-grid">
            {[["ISO Code", country.iso], ["Population", `${country.population}M`], ["GDP", `${country.gdp}B`], ["Healthcare Spend", `${country.healthcareSpendPct}% GDP`], ["Approved Drugs", country.approvedDrugs.toLocaleString()], ["Companies HQ", country.companiesHQ.toLocaleString()], ["Manufacturing Sites", country.manufacturingSites.toLocaleString()], ["Generic Penetration", country.genericPenetration]].map(([label, value]) => (
              <div key={label} className="info-card"><div className="info-label">{label}</div><div className="info-value">{value}</div></div>
            ))}
          </div>
          <div className="desc-box">{country.pricingPolicy}</div>
          <div className="tag-list">{country.approvalPathways.map(path => <span key={path} className="tag">{path}</span>)}</div>
        </section>
        <section className="profile-section two-col">
          <div>
            <div className="section-heading">Top diseases</div>
            <div className="mini-bars">{country.topDiseases.map(d => (
              <div key={d.name} className="mini-bar-row"><span>{d.name}</span><div className="mini-track"><div className="mini-fill" style={{ width: `${(d.patients / maxDiseasePatients) * 100}%` }} /></div><strong>{d.patients.toLocaleString()}K</strong></div>
            ))}</div>
          </div>
          <div>
            <div className="section-heading">Top companies</div>
            <table className="profile-table"><thead><tr><th>Company</th><th>Revenue</th><th>Pipeline</th></tr></thead><tbody>{country.topCompanies.map(co => <tr key={co.name}><td>{co.name}</td><td>${co.revenue}B</td><td>{co.pipeline}</td></tr>)}</tbody></table>
          </div>
        </section>
        <section className="profile-section">
          <div className="section-title-row"><div className="section-icon teal"><FlaskIcon /></div><div className="section-label">Recent Approvals and Trials</div></div>
          <div className="two-col">
            <table className="profile-table"><thead><tr><th>Drug</th><th>Company</th><th>Indication</th><th>Date</th></tr></thead><tbody>{country.recentApprovals.map(a => <tr key={`${a.drug}-${a.date}`}><td>{a.brand}</td><td>{a.company}</td><td>{a.indication}</td><td>{a.date}</td></tr>)}</tbody></table>
            <table className="profile-table"><thead><tr><th>NCT ID</th><th>Trial</th><th>Phase</th><th>Status</th></tr></thead><tbody>{country.activeTrialsList.map(t => <tr key={t.nctId}><td>{t.nctId}</td><td>{t.title}</td><td>{t.phase}</td><td>{t.status}</td></tr>)}</tbody></table>
          </div>
        </section>
      </div>
    </div>
  );
};

const CountryView = () => {
  const [, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All Regions");
  const [sortBy, setSortBy] = useState("marketSize2024");
  const apiCountries = useApiRows("/countries/", { page_size: 200 });
  const countriesSource = apiCountries;
  const regions = ["All Regions", ...Array.from(new Set(countriesSource.map(c => c.region).filter(Boolean)))];
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return countriesSource.filter(c => (region === "All Regions" || c.region === region) && (!q || c.name.toLowerCase().includes(q) || c.regulator.toLowerCase().includes(q) || c.region.toLowerCase().includes(q))).sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));
  }, [countriesSource, search, region, sortBy]);
  const totals = useMemo(() => ({ trials: countriesSource.reduce((s, c) => s + c.activeTrials, 0), market: countriesSource.reduce((s, c) => s + c.marketSize2024, 0), sites: countriesSource.reduce((s, c) => s + c.manufacturingSites, 0) }), [countriesSource]);
  return (
    <div className="profile-page">
      <div className="stat-grid">
        {[{ label: "Countries Tracked", val: countriesSource.length, delta: "Global coverage" }, { label: "Combined Market", val: `${totals.market.toFixed(0)}B`, delta: "2024 pharma market" }, { label: "Active Trials", val: totals.trials.toLocaleString(), delta: "Across tracked countries" }, { label: "Manufacturing Sites", val: totals.sites.toLocaleString(), delta: "API and fill-finish" }].map(s => <div key={s.label} className="stat-card"><div className="stat-val">{s.val}</div><div className="stat-label">{s.label}</div><div className="stat-delta up">{s.delta}</div></div>)}
      </div>
      <div className="toolbar">
        <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search country, regulator, region..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="filter-select" value={region} onChange={e => setRegion(e.target.value)}>{regions.map(r => <option key={r}>{r}</option>)}</select>
        <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="marketSize2024">Sort: Market Size</option><option value="activeTrials">Sort: Active Trials</option><option value="approvedDrugs">Sort: Approved Drugs</option><option value="cagr">Sort: CAGR</option></select>
        <span className="toolbar-info"><strong>{filtered.length}</strong> countries</span>
      </div>
      <div className="view-grid">{filtered.map(c => <div key={c.id} className="view-card" onClick={() => { setSelected(c); window.scrollTo({ top: 0, behavior: "smooth" }); }}><div className="view-card-title"><span>{c.flag}</span>{c.name}</div><div className="view-card-meta">{c.regulator} · {c.region}</div><div className="view-kpis"><div className="view-kpi"><div className="view-kpi-value">${c.marketSize2024}B</div><div className="view-kpi-label">Market 2024</div></div><div className="view-kpi"><div className="view-kpi-value">{c.activeTrials.toLocaleString()}</div><div className="view-kpi-label">Active Trials</div></div><div className="view-kpi"><div className="view-kpi-value">+{c.cagr}%</div><div className="view-kpi-label">CAGR</div></div><div className="view-kpi"><div className="view-kpi-value">{c.approvedDrugs.toLocaleString()}</div><div className="view-kpi-label">Approved Drugs</div></div><div className="view-kpi"><div className="view-kpi-value">{c.genericPenetration}</div><div className="view-kpi-label">Generic</div></div><div className="view-kpi"><div className="view-kpi-value">{c.patientAccessScore}/10</div><div className="view-kpi-label">Access</div></div></div><div className="view-tags"><span className="tag">{c.regulator}</span>{c.topTherapyAreas.slice(0, 2).map(t => <span key={t} className="tag" style={{ background: "var(--gray-100)", color: "var(--gray-600)", borderColor: "var(--gray-200)" }}>{t}</span>)}</div></div>)}</div>
    </div>
  );
};

export default CountryView;
