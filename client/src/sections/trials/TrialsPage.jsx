import { useState, useMemo, useCallback, useEffect } from "react";
import { useApiRows } from "../../api/client";
import { SearchIcon, ColsIcon, SortIcon, FilterIcon } from "../../components/Icons";
import { statusBadge, funderBadge, phaseBadge } from "../../components/helpers";
import {
  TRIAL_ROWS_PER_PAGE,
  BASIC_TRIAL_PAGE_SIZE,
  BASIC_TRIAL_COLUMNS,
  TRIAL_STATUSES,
  TRIAL_STUDY_TYPES,
  TRIAL_SUBTAB_ENDPOINTS,
  TRIAL_SUBTAB_COLUMNS,
} from "./constants";
import TrialProfile, { TrialSubtabRecordView } from "./TrialProfile";

const TrialsPage = ({ activeSubTab = "Basic" }) => {
  const [selectedTrial, setSelectedTrial] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [search, setSearch] = useState("");
  const [statusF, setStatusF] = useState("All");
  const [typeF, setTypeF] = useState("All");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const apiBasicTrials = useApiRows("/trials/", { page_size: 100 });
  const apiSubtabRows = useApiRows(TRIAL_SUBTAB_ENDPOINTS[activeSubTab] || "/trials/", { page_size: 100 });

  const columns = TRIAL_SUBTAB_COLUMNS[activeSubTab] || TRIAL_SUBTAB_COLUMNS.Basic;
  const baseTrialRows = apiBasicTrials;
  const rows = activeSubTab === "Basic" ? apiBasicTrials : apiSubtabRows;

  useEffect(() => {
    const id = setTimeout(() => {
      setSearch("");
      setStatusF("All");
      setTypeF("All");
      setSortKey(null);
      setSortDir("asc");
      setPage(1);
      setSelectedTrial(null);
      setSelectedRecord(null);
    }, 0);
    return () => clearTimeout(id);
  }, [activeSubTab]);

  const handleSort = useCallback((k) => {
    if (sortKey === k) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(k); setSortDir("asc"); }
    setPage(1);
  }, [sortKey]);

  const basicFiltered = useMemo(() => {
    let d = [...baseTrialRows];
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(t => t.nctId.toLowerCase().includes(q) || t.trialTitle.toLowerCase().includes(q) || t.sponsor.toLowerCase().includes(q) || t.drugName.toLowerCase().includes(q) || t.meshCondition.toLowerCase().includes(q));
    }
    if (statusF !== "All") d = d.filter(t => t.status === statusF);
    if (typeF !== "All") d = d.filter(t => t.studyType === typeF);
    if (sortKey) { d.sort((a, b) => { const av = (a[sortKey] || "").toString().toLowerCase(); const bv = (b[sortKey] || "").toString().toLowerCase(); return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av); }); }
    return d;
  }, [baseTrialRows, search, statusF, typeF, sortKey, sortDir]);

  const filtered = useMemo(() => {
    let d = [...rows];
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(row => columns.some(c => String(row[c.key] ?? "").toLowerCase().includes(q)));
    }
    if (sortKey) { d.sort((a, b) => { const av = (a[sortKey] || "").toString().toLowerCase(); const bv = (b[sortKey] || "").toString().toLowerCase(); return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av); }); }
    return d;
  }, [columns, rows, search, sortKey, sortDir]);

  const visibleRows = filtered.slice(0, TRIAL_ROWS_PER_PAGE);
  const basicTotalPages = Math.max(1, Math.ceil(basicFiltered.length / BASIC_TRIAL_PAGE_SIZE));
  const basicRows = basicFiltered.slice((page - 1) * BASIC_TRIAL_PAGE_SIZE, page * BASIC_TRIAL_PAGE_SIZE);

  if (selectedTrial) return <TrialProfile trial={selectedTrial} onBack={() => { setSelectedTrial(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
  if (selectedRecord) return <TrialSubtabRecordView activeSubTab={activeSubTab} row={selectedRecord} columns={columns} onBack={() => { setSelectedRecord(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;

  if (activeSubTab === "Basic") {
    return (
      <>
        <div className="toolbar">
          <div className="toolbar-info">Showing page <strong>{page}</strong> of <strong>{basicTotalPages}</strong>, Total Rows: <strong>{basicFiltered.length.toLocaleString()}</strong></div>
          <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search NCT ID, title, sponsor, drug…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} /></div>
          <select className="filter-select" value={statusF} onChange={e => { setStatusF(e.target.value); setPage(1); }}>{TRIAL_STATUSES.map(s => <option key={s}>{s}</option>)}</select>
          <select className="filter-select" value={typeF} onChange={e => { setTypeF(e.target.value); setPage(1); }}>{TRIAL_STUDY_TYPES.map(s => <option key={s}>{s}</option>)}</select>
          <button className="btn-cols"><ColsIcon /> Columns</button>
          <div className="pg-controls">
            <select className="pg-sel"><option>25</option><option>50</option><option>100</option></select>
            <button className="pg-btn" disabled={page === 1} onClick={() => setPage(1)}>First</button>
            <button className="pg-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            {Array.from({ length: basicTotalPages }, (_, i) => i + 1).filter(p => Math.abs(p - page) <= 2).map(p => (<button key={p} className={`pg-btn${p === page ? " active" : ""}`} onClick={() => setPage(p)}>{p}</button>))}
            <button className="pg-btn" disabled={page === basicTotalPages} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </div>
        <div className="table-container">
          <div className="table-scroll">
            <table>
              <thead><tr>{BASIC_TRIAL_COLUMNS.map(c => (<th key={c.key}><div className="th-inner">{c.label}<div className="th-actions"><button className={`th-btn${sortKey === c.key ? " active-sort" : ""}`} onClick={() => handleSort(c.key)}><SortIcon dir={sortKey === c.key ? sortDir : null} /></button><button className="th-btn"><FilterIcon /></button></div></div></th>))}</tr></thead>
              <tbody>
                {basicRows.length === 0 ? <tr><td colSpan={BASIC_TRIAL_COLUMNS.length}><div className="empty">No trials match your search.</div></td></tr> :
                basicRows.map(t => (
                  <tr key={t.nctId}>
                    <td><button className="nct-link" onClick={() => { setSelectedTrial(t); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{t.nctId}<span className="nct-arrow">↗</span></button></td>
                    <td style={{ maxWidth: 320, whiteSpace: "normal", fontSize: 11 }}>{t.trialTitle}</td>
                    <td style={{ maxWidth: 200, whiteSpace: "normal", fontSize: 11, color: "var(--gray-500)" }}>{t.officialTitle.length > 60 ? t.officialTitle.slice(0, 60) + "…" : t.officialTitle}</td>
                    <td>{statusBadge(t.status)}</td>
                    <td><span className={`badge ${t.studyType === "INTERVENTIONAL" ? "b-bio" : "b-phase1"}`}>{t.studyType}</span></td>
                    <td style={{ maxWidth: 160, whiteSpace: "normal", fontSize: 11 }}>{t.sponsor.length > 30 ? t.sponsor.slice(0, 30) + "…" : t.sponsor}</td>
                    <td>{funderBadge(t.funder)}</td>
                    <td>{phaseBadge(t.phase)}</td>
                    <td style={{ fontSize: 11 }}>{t.startDate}</td>
                    <td style={{ fontSize: 11 }}>{t.primaryCompletionDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-info">Showing <strong>1–{visibleRows.length}</strong> of <strong>{visibleRows.length.toLocaleString()}</strong></div>
        <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search NCT ID, title, site, investigator…" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="btn-cols"><ColsIcon /> Columns</button>
        <div className="pg-controls">
          <select className="pg-sel" value={TRIAL_ROWS_PER_PAGE} onChange={() => {}}>
            <option>10</option>
          </select>
          <button className="pg-btn" disabled>First</button>
          <button className="pg-btn" disabled>Prev</button>
          <button className="pg-btn active">1</button>
          <button className="pg-btn" disabled>Next</button>
          <button className="pg-btn" disabled>Last</button>
        </div>
      </div>
      <div className="table-container">
        <div className="table-scroll">
          <table>
            <thead><tr>{columns.map(c => (<th key={c.key}><div className="th-inner">{c.label}<div className="th-actions"><button className={`th-btn${sortKey === c.key ? " active-sort" : ""}`} onClick={() => handleSort(c.key)}><SortIcon dir={sortKey === c.key ? sortDir : null} /></button><button className="th-btn"><FilterIcon /></button></div></div></th>))}</tr></thead>
            <tbody>
              {visibleRows.length === 0 ? <tr><td colSpan={columns.length}><div className="empty">No trials match your search.</div></td></tr> :
              visibleRows.map((row, idx) => (
                <tr key={`${activeSubTab}-${row.nctId}-${idx}`}>
                  {columns.map(col => (
                    <td key={col.key} style={{ maxWidth: col.key === "description" || col.key === "facility" || col.key === "groupDescription" ? 360 : 220, whiteSpace: col.key === "nctId" ? "nowrap" : "normal", fontSize: 11 }}>
                      {col.key === "nctId" ? (
                        <button className="nct-link" onClick={() => { setSelectedRecord(row); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{row.nctId}<span className="nct-arrow">↗</span></button>
                      ) : col.key === "status" && row[col.key] ? (
                        statusBadge(row[col.key])
                      ) : (
                        row[col.key] || <span style={{ color: "var(--gray-300)" }}>—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TrialsPage;
