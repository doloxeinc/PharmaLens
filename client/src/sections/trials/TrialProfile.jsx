import { useState, useCallback, useRef, useEffect } from "react";
import { useApiRows } from "../../api/client";
import { FlaskIcon, ColsIcon, ExtIcon, PinIcon } from "../../components/Icons";
import { statusBadge, funderBadge, intBadge } from "../../components/helpers";
import { TRIAL_PROFILE_TABS } from "./constants";

export const TrialSubtabRecordView = ({ activeSubTab, row, columns, onBack }) => {
  const title =
    row.trialTitle || row.title || row.name || row.normalizedName || row.facility ||
    row.collaboratorName || row.groupTitle || row.aeId || row.flowId || row.nctId;
  const subtitle =
    row.description || row.groupDescription || row.groupDesc || row.armGroupLabels ||
    row.email || row.country || "";

  return (
    <div className="profile">
      <div className="breadcrumb">
        <button onClick={onBack}>Clinical Trials</button>
        <span>›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{activeSubTab}</span>
        <span>›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{row.nctId}</span>
      </div>

      <div className="ph">
        <div className="ph-icon"><FlaskIcon /></div>
        <div className="ph-body">
          <div className="ph-nct">{row.nctId} &nbsp;·&nbsp; {activeSubTab}</div>
          <div className="ph-title">{title}</div>
          {subtitle && <div className="ph-official">{subtitle}</div>}
          <div className="ph-badges">
            <span className="ph-badge phb-blue">{activeSubTab}</span>
            {row.type && <span className="ph-badge phb-cyan">{row.type}</span>}
            {row.studyType && <span className="ph-badge phb-cyan">{row.studyType}</span>}
            {row.status && <span className="ph-badge phb-green">{row.status}</span>}
          </div>
        </div>
      </div>

      <div className="profile-body">
        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon blue"><FlaskIcon /></div>
            <span className="section-label">{activeSubTab} Record View</span>
          </div>
          <div className="ig">
            {columns.map(col => (
              <div key={col.key} className="ic">
                <div className="ic-label">{col.label}</div>
                <div className="ic-val">{row[col.key] || "—"}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <div className="section-title-row">
            <div className="section-icon teal"><ColsIcon /></div>
            <span className="section-label">Table Row</span>
          </div>
          <div className="table-container" style={{ marginTop: 0 }}>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>{columns.map(col => <th key={col.key}>{col.label}</th>)}</tr>
                </thead>
                <tbody>
                  <tr>
                    {columns.map(col => (
                      <td key={col.key} style={{ maxWidth: 360, whiteSpace: "normal", fontSize: 11 }}>
                        {row[col.key] || <span style={{ color: "var(--gray-300)" }}>—</span>}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrialProfile = ({ trial, onBack }) => {
  const [activeTab, setActiveTab] = useState("tsec-basic");
  const tabsBarRef    = useRef(null);
  const tabsWrapperRef = useRef(null);
  const observerRef   = useRef(null);
  const isClickScrolling = useRef(false);
  const clickScrollTimer = useRef(null);

  const bm = useApiRows("/trial-data/biomarkers", { nct_id: trial.nctId, page_size: 100 })
    .map(row => row.normalizedName || row);
  const locs = useApiRows("/trial-data/clinical-sites", { nct_id: trial.nctId, page_size: 100 });
  const invs = useApiRows("/trial-data/investigators", { nct_id: trial.nctId, page_size: 100 });
  const designRows = useApiRows("/trial-data/study-design", { nct_id: trial.nctId, page_size: 1 });
  const designRow = designRows[0] || {};
  const interventions = useApiRows("/trial-data/interventions", { nct_id: trial.nctId, page_size: 100 });
  const outcomes = useApiRows("/trial-data/outcomes", { nct_id: trial.nctId, page_size: 100 });
  const flow = useApiRows("/trial-data/participant-flow", { nct_id: trial.nctId, page_size: 100 })
    .map(row => ({
      milestone: row.withdrawReason || row.groupTitle || row.flowId,
      percentage: row.count ? `${Math.min(100, Number(row.count) || 0)}%` : "0%",
      participants: Number(row.count) || 0,
    }));
  const ae = useApiRows("/trial-data/adverse-events", { nct_id: trial.nctId, page_size: 100 })
    .map(row => ({
      term: row.groupTitle || row.groupDesc || row.aeId,
      frequency: row.seriousAffected || row.otherAffected || row.deathsAffected || "0",
      grade34: row.freqThreshold || "0",
      serious: Number(row.seriousAffected) > 0 || Number(row.deathsAffected) > 0,
    }));

  // ── scroll-nav helpers (identical pattern to DrugProfile) ──
  const scrollTabIntoView = useCallback((tabId) => {
    const bar = tabsBarRef.current; if (!bar) return;
    const btn = bar.querySelector(`[data-tabid="${tabId}"]`); if (!btn) return;
    const tl = btn.offsetLeft, tw = btn.offsetWidth, bw = bar.clientWidth, bs = bar.scrollLeft;
    if (tl < bs + 16) bar.scrollTo({ left: tl - 16, behavior: "smooth" });
    else if (tl + tw > bs + bw - 16) bar.scrollTo({ left: tl + tw - bw + 16, behavior: "smooth" });
  }, []);

  const handleTabClick = useCallback((tabId) => {
    setActiveTab(tabId); scrollTabIntoView(tabId);
    const target  = document.getElementById(tabId);
    const wrapper = tabsWrapperRef.current;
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
      entries.forEach((entry) => {
        if (entry.isIntersecting) { setActiveTab(entry.target.id); scrollTabIntoView(entry.target.id); }
      });
    }, { root: null, rootMargin: "-110px 0px -55% 0px", threshold: 0 });
    TRIAL_PROFILE_TABS.forEach(({ id }) => { const el = document.getElementById(id); if (el) observerRef.current.observe(el); });
    return () => { observerRef.current?.disconnect(); clearTimeout(clickScrollTimer.current); };
  }, [scrollTabIntoView]);

  return (
    <div className="profile">
      {/* breadcrumb */}
      <div className="breadcrumb">
        <button onClick={onBack}>Clinical Trials</button>
        <span>›</span>
        <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{trial.nctId}</span>
      </div>

      {/* header */}
      <div className="ph">
        <div className="ph-icon"><FlaskIcon /></div>
        <div className="ph-body">
          <div className="ph-nct">{trial.nctId} &nbsp;·&nbsp; {trial.studyType}</div>
          <div className="ph-title">{trial.trialTitle}</div>
          <div className="ph-official">{trial.officialTitle}</div>
          <div className="ph-badges">
            {statusBadge(trial.status)}
            <span className="ph-badge phb-cyan">{trial.studyType}</span>
            <span className="ph-badge phb-amber">{trial.phase}</span>
            <span className="ph-badge phb-blue">{trial.meshCondition}</span>
            {trial.hasResults && <span className="ph-badge phb-green">Results Available</span>}
            {trial.funder === "INDUSTRY" && <span className="ph-badge phb-blue">Industry Funded</span>}
          </div>
        </div>
        <div className="ph-meta">
          <div className="ph-meta-item"><div className="ph-meta-label">Enrolled Subjects</div><div className="ph-meta-val">{trial.enrolledSubjects.toLocaleString()}</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Duration</div><div className="ph-meta-val">{trial.trialDurationMonths} months</div></div>
          <div className="ph-meta-item"><div className="ph-meta-label">Results</div><div className={`ph-meta-val ${trial.hasResults ? "positive" : "negative"}`}>{trial.hasResults ? "✓ Posted" : "Not Posted"}</div></div>
        </div>
      </div>

      {/* sticky scroll-nav tabs */}
      <div className="profile-tabs-wrapper" ref={tabsWrapperRef}>
        <div className="profile-tabs" ref={tabsBarRef}>
          {TRIAL_PROFILE_TABS.map(t => (
            <button
              key={t.id}
              data-tabid={t.id}
              className={`ptab${activeTab === t.id ? " active" : ""}`}
              onClick={() => handleTabClick(t.id)}
            >{t.label}</button>
          ))}
        </div>
      </div>

      {/* all sections on one page */}
      <div className="profile-body">

        {/* ── BASIC ── */}
        <div className="profile-section" id="tsec-basic">
          <div className="section-title-row">
            <div className="section-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg></div>
            <span className="section-label">Basic Information</span>
          </div>
          <div className="ig">
            {[["NCT ID",trial.nctId],["Start Date",trial.startDate],["Primary Completion",trial.primaryCompletionDate],["Completion Date",trial.completionDate],["Status",trial.status],["Study Type",trial.studyType],["Phase",trial.phase],["Gender",trial.gender],["Min Age",trial.minAge],["Max Age",trial.maxAge||"—"],["Planned Subjects",trial.plannedSubjects.toLocaleString()],["Enrolled Subjects",trial.enrolledSubjects.toLocaleString()],["Countries",trial.countries.join(", ")],["Locations",`${locs.length} sites`],["Funded By",trial.funder],["Sponsor",trial.sponsor],["Duration (months)",trial.trialDurationMonths],["Healthy Volunteers",trial.healthyVolunteers?"Yes":"No"],["Added Date",trial.addedDate],["Last Updated",trial.lastUpdated]].map(([l,v])=>(
              <div key={l} className="ic"><div className="ic-label">{l}</div><div className="ic-val">{v}</div></div>
            ))}
          </div>
          <div className="sh" style={{ marginBottom:".75rem" }}>MeSH Conditions</div>
          <div className="tag-list" style={{ marginBottom:"1.25rem" }}>
            {trial.meshCondition.split(", ").map(k=><span key={k} className="tag">{k}</span>)}
          </div>
          <div className="sh" style={{ marginBottom:".75rem" }}>Keywords</div>
          <div className="tag-list">
            {trial.keywords.map(k=><span key={k} className="tag" style={{ background:"var(--gray-100)",color:"var(--gray-600)",borderColor:"var(--gray-200)" }}>{k}</span>)}
          </div>
          {trial.resultsUrl && (
            <div style={{ marginTop:"1.25rem" }}>
              <div className="sh" style={{ marginBottom:".5rem" }}>Results Link</div>
              <a href={trial.resultsUrl} target="_blank" rel="noreferrer" className="ext-link"><ExtIcon /> {trial.resultsUrl}</a>
            </div>
          )}
        </div>

        {/* ── STUDY DESIGN ── */}
        <div className="profile-section" id="tsec-design">
          <div className="section-title-row">
            <div className="section-icon teal"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg></div>
            <span className="section-label">Study Design</span>
          </div>
          <div className="ig">
            {[["Study Type",trial.studyType],["Phase",trial.phase],["Allocation",designRow.allocation||"—"],["Intervention Model",designRow.interventionModel||"—"],["Masking",designRow.masking||"—"],["Who Masked",designRow.whoMasked||"—"],["Primary Purpose",designRow.primaryPurpose||"—"],["Enrollment Count",designRow.enrollmentCount||"—"],["Enrollment Type",designRow.enrollmentType||"—"],["Endpoint Classification",trial.endpointClassification||"—"],["Single/Multi Country",trial.countries.length>1?"Multi-Country":"Single Country"],["Number of Locations",locs.length||"—"]].map(([l,v])=>(
              <div key={l} className="ic"><div className="ic-label">{l}</div><div className="ic-val">{v}</div></div>
            ))}
          </div>
          <div className="sh" style={{ marginBottom:".75rem" }}>Outcome Classification</div>
          <div className={`result-box${trial.hasResults ? "" : " result-box-neg"}`}>
            <div className="result-classification">{trial.endpointClassification || "No results posted"}</div>
            <div className="result-text">{trial.trialOutcome}</div>
          </div>
        </div>

        {/* ── INTERVENTIONS ── */}
        <div className="profile-section" id="tsec-interventions">
          <div className="section-title-row">
            <div className="section-icon amber"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><path d="M9 3h6M9 3v8l-4.5 7.5A2 2 0 006.24 21h11.52a2 2 0 001.74-2.5L15 11V3M9 3h6"/><path d="M6.5 16h11" strokeDasharray="2 2"/></svg></div>
            <span className="section-label">Interventions</span>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table className="pt">
              <thead><tr><th>Intervention Type</th><th>Drug / Product Name</th><th>Description</th><th>Arm Group Labels</th><th>Other Names</th></tr></thead>
              <tbody>
                {interventions.length === 0 ? (
                  <tr><td colSpan={5}><div className="empty">No intervention data available for this trial.</div></td></tr>
                ) : interventions.map((row, i) => (
                  <tr key={i}>
                    <td>{intBadge(row.type)}</td>
                    <td style={{ fontWeight:600, color:"var(--blue)" }}>{row.name}</td>
                    <td style={{ whiteSpace:"normal", maxWidth:260 }}>{row.description || "—"}</td>
                    <td style={{ whiteSpace:"normal", maxWidth:180, fontSize:11 }}>{row.armGroupLabels || "—"}</td>
                    <td style={{ fontSize:11 }}>{row.otherNames || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── COLLABORATORS ── */}
        <div className="profile-section" id="tsec-collaborators">
          <div className="section-title-row">
            <div className="section-icon purple"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
            <span className="section-label">Collaborators</span>
          </div>
          <table className="pt">
            <thead><tr><th>Role</th><th>Organization</th><th>Type</th><th>Country</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight:500 }}>Sponsor (Lead)</td><td style={{ fontWeight:600 }}>{trial.sponsor}</td><td>{funderBadge(trial.funder)}</td><td>United States</td></tr>
              {trial.collaborator && <tr><td>Collaborator</td><td>{trial.collaborator}</td><td>{funderBadge("INDUSTRY")}</td><td>United States</td></tr>}
            </tbody>
          </table>
        </div>

        {/* ── OUTCOMES ── */}
        <div className="profile-section" id="tsec-outcomes">
          <div className="section-title-row">
            <div className="section-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg></div>
            <span className="section-label">Outcomes</span>
          </div>
          {outcomes.length > 0 ? (
            <>
              {trial.hasResults && (
                <>
                  <div className="result-box" style={{ marginBottom:"1.25rem" }}>
                    <div className="result-classification">{trial.endpointClassification}</div>
                    <div className="result-text">{trial.trialOutcome}</div>
                  </div>
                  <div className="ig">
                    <div className="ic"><div className="ic-label">Results Posted</div><div className="ic-val">{trial.resultsPostedDate}</div></div>
                    {trial.resultsUrl && <div className="ic"><div className="ic-label">Study URL</div><div className="ic-val"><a href={trial.resultsUrl} className="ext-link" target="_blank" rel="noreferrer"><ExtIcon /> View</a></div></div>}
                  </div>
                </>
              )}
              <div className="sh" style={{ marginBottom:"1rem" }}>Primary &amp; Secondary Outcomes</div>
              <table className="pt">
                <thead><tr><th>Type</th><th>Outcome Measure</th><th>Description</th><th>Created On</th></tr></thead>
                <tbody>
                  {outcomes.map((o, i) => (
                    <tr key={i}>
                      <td><span className={`badge ${o.type === "PRIMARY" ? "b-phase3" : o.type === "SECONDARY" ? "b-phase2" : "b-phase1"}`}>{o.type}</span></td>
                      <td style={{ whiteSpace:"normal", maxWidth:220 }}>{o.title}</td>
                      <td style={{ whiteSpace:"normal", maxWidth:280, fontSize:11, color:"var(--gray-500)" }}>{o.description || "—"}</td>
                      <td style={{ fontSize:11 }}>{o.createdOn || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <div className="result-box result-box-neg"><div className="result-text">No outcome data available for this trial.</div></div>
          )}
        </div>

        {/* ── BIOMARKERS ── */}
        <div className="profile-section" id="tsec-biomarkers">
          <div className="section-title-row">
            <div className="section-icon teal"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
            <span className="section-label">BioMarkers ({bm.length})</span>
          </div>
          {bm.length === 0 ? (
            <div className="empty">No biomarker data available for this trial.</div>
          ) : (
            <div style={{ overflowX:"auto" }}>
              <table className="pt">
                <thead><tr><th>Normalized Name</th><th>Type</th><th>Specimen</th><th>Assay</th><th>Source Section</th><th>Thresholds</th><th>MeSH ID</th><th>Confidence</th><th>Notes</th></tr></thead>
                <tbody>
                  {bm.map((b, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight:500, whiteSpace:"normal", maxWidth:180 }}>{b.normalizedName}</td>
                      <td><span className="badge" style={{ background:b.type==="Genomic"?"var(--purple-light)":b.type==="Inflammatory"?"var(--red-light)":b.type==="Endocrine"?"var(--amber-light)":"var(--accent-light)", color:b.type==="Genomic"?"var(--purple)":b.type==="Inflammatory"?"var(--red)":b.type==="Endocrine"?"var(--amber)":"#086082" }}>{b.type}</span></td>
                      <td>{b.specimen}</td>
                      <td>{b.assay}</td>
                      <td style={{ whiteSpace:"normal", maxWidth:140, fontSize:10 }}>{b.sourceSection}</td>
                      <td>{b.thresholds||"—"}</td>
                      <td style={{ fontSize:10 }}>{b.ontologyMappings.map(m=>`${m.system}:${m.id}`).join(", ")}</td>
                      <td>
                        <div className="conf-bar">
                          <div className="conf-track"><div className="conf-fill" style={{ width:`${b.confidence*100}%` }}/></div>
                          <span className="conf-num">{(b.confidence*100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td style={{ whiteSpace:"normal", maxWidth:200, fontSize:10, color:"var(--gray-500)" }}>{b.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── INVESTIGATORS ── */}
        <div className="profile-section" id="tsec-investigators">
          <div className="section-title-row">
            <div className="section-icon amber"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg></div>
            <span className="section-label">Investigators</span>
          </div>
          {invs.length === 0 ? (
            <div className="empty">No investigator data available.</div>
          ) : (
            <table className="pt">
              <thead><tr><th>Position</th><th>Investigator</th><th>Qualification</th><th>Company / Affiliation</th><th>Source URL</th></tr></thead>
              <tbody>
                {invs.map((inv, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight:500 }}>{inv.position}</td>
                    <td>{inv.investigator}</td>
                    <td>{inv.qualification||"—"}</td>
                    <td>{inv.company}</td>
                    <td><a href={inv.url} target="_blank" rel="noreferrer" className="ext-link"><ExtIcon /> View</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* ── CLINICAL SITES ── */}
        <div className="profile-section" id="tsec-sites">
          <div className="section-title-row">
            <div className="section-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
            <span className="section-label">Clinical Sites ({locs.length})</span>
          </div>
          {locs.length === 0 ? (
            <div className="empty">No location data available for this trial.</div>
          ) : (
            <>
              <div className="map-placeholder" style={{ marginBottom:"1rem" }}>
                <div style={{ marginBottom:6 }}><PinIcon /></div>
                <div>{locs.length} clinical sites across {[...new Set(locs.map(l=>l.country))].join(", ")}</div>
                <div style={{ fontSize:10, marginTop:4 }}>
                  {import.meta.env.VITE_MAPBOX_TOKEN
                    ? "Map rendering not yet implemented for this token"
                    : "Set VITE_MAPBOX_TOKEN to enable an interactive Mapbox / Google Maps view"}
                </div>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table className="pt">
                  <thead><tr><th>#</th><th>Site Name</th><th>Country</th><th>State</th><th>City</th><th>ZIP</th><th>Latitude</th><th>Longitude</th></tr></thead>
                  <tbody>
                    {locs.map((l, i) => (
                      <tr key={i}>
                        <td style={{ color:"var(--gray-300)" }}>{i+1}</td>
                        <td style={{ fontWeight:500, whiteSpace:"normal" }}>{l.siteName}</td>
                        <td>{l.country}</td><td>{l.state||"—"}</td><td>{l.city}</td>
                        <td>{l.zipCode||"—"}</td>
                        <td style={{ fontFamily:"monospace", fontSize:10 }}>{l.lat}</td>
                        <td style={{ fontFamily:"monospace", fontSize:10 }}>{l.lng}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* ── PARTICIPANT FLOW ── */}
        <div className="profile-section" id="tsec-flow">
          <div className="section-title-row">
            <div className="section-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></div>
            <span className="section-label">Participant Flow</span>
          </div>
          {flow.length === 0 ? (
            <div className="empty">No participant flow data available for this trial.</div>
          ) : (
            <>
              <div className="flow-list">
                {flow.map((f, i) => (
                  <div key={i} className="flow-item">
                    <span className="flow-num">{i+1}</span>
                    <span className="flow-label">{f.milestone}</span>
                    <div className="flow-track"><div className="flow-fill" style={{ width:f.percentage }}/></div>
                    <span className="flow-pct">{f.percentage}</span>
                    <span className="flow-n">n = {f.participants.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:"1rem", fontSize:11, color:"var(--gray-400)" }}>Enrolled: {trial.enrolledSubjects.toLocaleString()} · Sponsor: {trial.sponsor}</div>
            </>
          )}
        </div>

        {/* ── ADVERSE EVENTS ── */}
        <div className="profile-section" id="tsec-ae">
          <div className="section-title-row">
            <div className="section-icon red"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg></div>
            <span className="section-label">Adverse Events ({ae.length})</span>
          </div>
          {ae.length === 0 ? (
            <div className="empty">No adverse event data available for this trial.</div>
          ) : (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"10px", marginBottom:"1.25rem" }}>
                {[{label:"Total AE Events",val:ae.length,color:"var(--blue)"},{label:"Serious AEs",val:ae.filter(a=>a.serious).length,color:"var(--red)"},{label:"Grade 3–4 Events",val:ae.filter(a=>parseFloat(a.grade34)>1).length,color:"var(--amber)"}].map(({label,val,color})=>(
                  <div key={label} className="ic" style={{ textAlign:"center" }}>
                    <div className="ic-label">{label}</div>
                    <div style={{ fontSize:22, fontWeight:600, color }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ overflowX:"auto" }}>
                <table className="pt">
                  <thead><tr><th>Event Term</th><th>Category</th><th>Frequency (All Grades)</th><th>Grade 3–4</th><th>Serious</th></tr></thead>
                  <tbody>
                    {ae.map((a, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight:500 }}><span className="ae-dot" style={{ background:a.serious?"var(--red)":"var(--blue-mid)" }}/>{a.term}</td>
                        <td>{a.category}</td>
                        <td className="ae-freq">{a.frequency}</td>
                        <td className="ae-g34">{a.grade34}</td>
                        <td>{a.serious ? <span className="badge b-terminated">Serious</span> : <span style={{ color:"var(--gray-300)", fontSize:10 }}>—</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default TrialProfile;
