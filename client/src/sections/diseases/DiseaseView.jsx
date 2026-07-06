import { useState, useMemo } from "react";
import { useApiRows } from "../../api/client";
import { SearchIcon, DNAIcon } from "../../components/Icons";

const DiseaseProfile = ({ disease, onBack }) => {
  const marketForecast = [{ year: 2024, size: disease.marketSize2024 }, { year: 2030, size: disease.marketSize2030 }];
  const maxMarket = Math.max(...marketForecast.map(m => m.size || 0), 1);
  return (
    <div className="profile-page">
      <div className="profile-breadcrumb"><button onClick={onBack}>Disease View</button><span className="crumb-sep">›</span><span>{disease.name}</span></div>
      <div className="profile-header">
        <div className="profile-avatar"><DNAIcon /></div>
        <div className="profile-title">
          <div className="ph-nct">Disease Profile · {disease.therapyArea}</div>
          <div className="profile-drug-name">{disease.name}</div>
          <div className="profile-subtitle">{disease.aliases} · ICD-10 {disease.icd10} · MeSH {disease.meshId}</div>
          <div className="profile-badges"><span className="pbadge pbadge-blue">{disease.category}</span><span className="pbadge pbadge-amber">Unmet Need: {disease.unmetNeed}</span><span className="pbadge pbadge-teal">+{disease.cagr}% CAGR</span></div>
        </div>
        <div className="ph-meta"><div className="ph-meta-item"><div className="ph-meta-label">Prevalence</div><div className="ph-meta-val">{disease.prevalence}</div></div><div className="ph-meta-item"><div className="ph-meta-label">Market 2024</div><div className="ph-meta-val">${disease.marketSize2024}B</div></div><div className="ph-meta-item"><div className="ph-meta-label">Trials</div><div className="ph-meta-val positive">{disease.keyTrials.toLocaleString()}</div></div></div>
      </div>
      <div className="profile-body" style={{ borderTop: "1px solid var(--gray-200)", borderRadius: "var(--radius-lg)" }}>
        <section className="profile-section"><div className="section-title-row"><div className="section-icon blue"><DNAIcon /></div><div className="section-label">Disease Overview</div></div><div className="desc-box">{disease.description}</div><div className="info-grid">{[["Therapy Area", disease.therapyArea], ["Prevalence", disease.prevalence], ["Incidence", disease.incidence], ["Market 2030", `${disease.marketSize2030}B`], ["Key Trials", disease.keyTrials.toLocaleString()], ["Key Companies", disease.keyCompanies.join(", ")]].map(([label, value]) => <div key={label} className="info-card"><div className="info-label">{label}</div><div className="info-value">{value}</div></div>)}</div><div className="tag-list">{disease.keyDrugs.map(d => <span key={d} className="tag">{d}</span>)}</div></section>
        <section className="profile-section two-col">
          <div><div className="section-heading">Key Drugs</div><table className="profile-table"><thead><tr><th>Drug</th><th>Therapy Area</th><th>Status</th></tr></thead><tbody>{disease.keyDrugs.map(drug => <tr key={drug}><td>{drug}</td><td>{disease.therapyArea}</td><td>Tracked</td></tr>)}</tbody></table></div>
          <div><div className="section-heading">Market Forecast</div><div className="mini-bars">{marketForecast.map(m => <div key={m.year} className="mini-bar-row"><span>{m.year}</span><div className="mini-track"><div className="mini-fill" style={{ width: `${((m.size || 0) / maxMarket) * 100}%` }} /></div><strong>${m.size}B</strong></div>)}</div></div>
        </section>
      </div>
    </div>
  );
};

const DiseaseView = () => {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All");
  const apiDiseases = useApiRows("/diseases/", { page_size: 200 });
  const diseasesSource = apiDiseases;
  const areas = ["All", ...Array.from(new Set(diseasesSource.map(d => d.therapyArea)))];
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return diseasesSource.filter(d => (area === "All" || d.therapyArea === area) && (!q || d.name.toLowerCase().includes(q) || d.aliases.toLowerCase().includes(q) || d.therapyArea.toLowerCase().includes(q)));
  }, [diseasesSource, search, area]);
  if (selected) return <DiseaseProfile disease={selected} onBack={() => { setSelected(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
  return (
    <div className="profile-page">
      <div className="stat-grid">
        {[{ label: "Diseases Tracked", val: diseasesSource.length, delta: "Featured therapeutic areas" }, { label: "Key Drugs", val: diseasesSource.reduce((s, d) => s + (d.keyDrugs?.length || 0), 0), delta: "Mapped records" }, { label: "Active Trials", val: diseasesSource.reduce((s, d) => s + (d.keyTrials || 0), 0).toLocaleString(), delta: "Across disease set" }, { label: "Global Market 2024", val: `${diseasesSource.reduce((s, d) => s + (d.marketSize2024 || 0), 0).toFixed(1)}B`, delta: "Selected markets" }].map(s => <div key={s.label} className="stat-card"><div className="stat-val">{s.val}</div><div className="stat-label">{s.label}</div><div className="stat-delta up">{s.delta}</div></div>)}
      </div>
      <div className="toolbar"><div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search disease name, alias, area..." value={search} onChange={e => setSearch(e.target.value)} /></div><select className="filter-select" value={area} onChange={e => setArea(e.target.value)}>{areas.map(a => <option key={a}>{a}</option>)}</select><span className="toolbar-info"><strong>{filtered.length}</strong> diseases</span></div>
      <div className="view-grid">{filtered.map(d => <div key={d.id} className="view-card" onClick={() => { setSelected(d); window.scrollTo({ top: 0, behavior: "smooth" }); }}><div className="view-card-title">{d.name}</div><div className="view-card-meta">{d.aliases} · ICD-10 {d.icd10}</div><div className="view-kpis"><div className="view-kpi"><div className="view-kpi-value">{d.prevalence}</div><div className="view-kpi-label">Prevalence</div></div><div className="view-kpi"><div className="view-kpi-value">${d.marketSize2024}B</div><div className="view-kpi-label">Market 2024</div></div><div className="view-kpi"><div className="view-kpi-value">+{d.cagr}%</div><div className="view-kpi-label">CAGR</div></div><div className="view-kpi"><div className="view-kpi-value">{d.keyTrials.toLocaleString()}</div><div className="view-kpi-label">Trials</div></div><div className="view-kpi"><div className="view-kpi-value">{d.unmetNeed}</div><div className="view-kpi-label">Unmet Need</div></div><div className="view-kpi"><div className="view-kpi-value">{d.therapyArea}</div><div className="view-kpi-label">Area</div></div></div><div className="view-tags"><span className="tag">{d.category}</span>{d.keyDrugs.slice(0, 2).map(k => <span key={k} className="tag" style={{ background: "var(--gray-100)", color: "var(--gray-600)", borderColor: "var(--gray-200)" }}>{k}</span>)}</div></div>)}</div>
    </div>
  );
};

export default DiseaseView;
