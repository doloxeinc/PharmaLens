import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { apiGet, useApiRows } from "../../api/client";
import { SearchIcon, ColsIcon, SortIcon, FilterIcon, ChevronL, ChevronR } from "../../components/Icons";
import { getStageBadge, getDesigClass } from "../../components/helpers";
import {
  DRUG_COLUMNS,
  DRUG_ROWS_PER_PAGE_OPTIONS,
  DEVELOPMENT_COLUMNS,
  buildDevelopmentProfile,
  REVIEW_DESIGNATION_COLUMNS,
  buildReviewDesignationProfile,
  DRUG_EXPIRY_COLUMNS,
  buildExpiryDrugProfile,
  SALES_FORECAST_COLUMNS,
  SALES_FORECAST_YEARS,
  buildSalesForecastProfile,
} from "./constants";
import DrugProfile, {
  DevelopmentProfile,
  ReviewDesignationProfile,
  PatentExpiryProfile,
  SalesForecastProfile,
} from "./DrugProfile";

const DrugsPage = ({ activeSubTab, subTabClickId }) => {
  const [selectedDrug, setSelectedDrug] = useState(null);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [therapyFilter, setTherapyFilter] = useState("All");
  const [stages, setStages] = useState(["All"]);
  const [therapyAreas, setTherapyAreas] = useState(["All"]);
  useEffect(() => {
    apiGet("/drugs/filters")
      .then(data => {
        if (data.stages) setStages(["All", ...data.stages]);
        if (data.therapyAreas) setTherapyAreas(["All", ...data.therapyAreas]);
      })
      .catch(() => {});
  }, []);
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [hiddenColsByTab, setHiddenColsByTab] = useState({});
  const [colsPanelOpen, setColsPanelOpen] = useState(false);
  const colsPanelRef = useRef(null);
  const apiDrugRows = useApiRows("/drugs/", { page_size: 100 });
  const apiDevelopmentRows = useApiRows("/drug-data/development", { page_size: 100 });
  const apiReviewRows = useApiRows("/drug-data/review-designations", { page_size: 100 });
  const apiSalesRowsRaw = useApiRows("/drug-data/sales-forecasts", { page_size: 100 });
  const apiExpiryRowsRaw = useApiRows("/drug-data/expiries", { page_size: 100 });

  const drugRowsSource = apiDrugRows;
  const developmentSourceRows = apiDevelopmentRows;
  const reviewSourceRows = apiReviewRows;
  const salesSourceRows = useMemo(() => (
    apiSalesRowsRaw.length
      ? apiSalesRowsRaw.map(row => ({ ...row, sales: row.salesByYear || row.sales || {} }))
      : []
  ), [apiSalesRowsRaw]);
  const expirySourceRows = useMemo(() => (
    apiExpiryRowsRaw.length
      ? apiExpiryRowsRaw.map(row => ({
          ...row,
          patentExpiry: row.patentExpiryDate || row.patentExpiry || "",
          patentNumber: row.source || row.patentNumber || "",
          patentType: row.expiryType || row.patentType || "",
        }))
      : []
  ), [apiExpiryRowsRaw]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const frame = window.requestAnimationFrame(() => {
      setSelectedDrug(null);
      setCurrentPage(1);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeSubTab, subTabClickId]);

  const handleSort = useCallback((key) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
    setCurrentPage(1);
  }, [sortKey]);

  const COL_MAP = {
    "Basic": DRUG_COLUMNS,
    "Development": DEVELOPMENT_COLUMNS,
    "Review Designation": REVIEW_DESIGNATION_COLUMNS,
    "Sales And Forecast": SALES_FORECAST_COLUMNS,
    "Drug Expiry": DRUG_EXPIRY_COLUMNS,
  };
  const activeColsList = COL_MAP[activeSubTab] || DRUG_COLUMNS;
  const hiddenCols = hiddenColsByTab[activeSubTab] || new Set();
  const visibleCols = activeColsList.filter(col => !hiddenCols.has(col.key));

  const toggleCol = useCallback((key) => {
    setHiddenColsByTab(prev => {
      const current = new Set(prev[activeSubTab] || []);
      if (current.has(key)) current.delete(key); else current.add(key);
      return { ...prev, [activeSubTab]: new Set(current) };
    });
  }, [activeSubTab]);

  const resetCols = useCallback(() => {
    setHiddenColsByTab(prev => ({ ...prev, [activeSubTab]: new Set() }));
  }, [activeSubTab]);

  useEffect(() => {
    if (!colsPanelOpen) return;
    const handleOutside = (e) => {
      if (colsPanelRef.current && !colsPanelRef.current.contains(e.target)) setColsPanelOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [colsPanelOpen]);

  const colsButton = (
    <div className="cols-panel-wrap" ref={colsPanelRef}>
      <button className={`btn-cols${colsPanelOpen ? " active" : ""}`} onClick={() => setColsPanelOpen(o => !o)}>
        <ColsIcon /> Columns{hiddenCols.size > 0 ? ` (${visibleCols.length}/${activeColsList.length})` : ""}
      </button>
      {colsPanelOpen && (
        <div className="cols-panel">
          <div className="cols-panel-header">
            <span>Columns</span>
            {hiddenCols.size > 0 && <button onClick={resetCols}>Reset</button>}
          </div>
          {activeColsList.map(col => (
            <label key={col.key} className="cols-panel-item">
              <input type="checkbox" checked={!hiddenCols.has(col.key)} onChange={() => toggleCol(col.key)} />
              {col.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );

  const filtered = useMemo(() => {
    let data = [...drugRowsSource];
    if (search) { const q = search.toLowerCase(); data = data.filter(d => (d.drugName || "").toLowerCase().includes(q) || (d.brandName || "").toLowerCase().includes(q) || (d.company || "").toLowerCase().includes(q) || (d.indication || "").toLowerCase().includes(q)); }
    if (stageFilter !== "All") data = data.filter(d => d.stage === stageFilter);
    if (therapyFilter !== "All") data = data.filter(d => d.therapyArea === therapyFilter);
    if (sortKey) { data.sort((a, b) => { const av = (a[sortKey] || "").toString().toLowerCase(); const bv = (b[sortKey] || "").toString().toLowerCase(); return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av); }); }
    return data;
  }, [drugRowsSource, search, stageFilter, therapyFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginated = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const developmentRows = useMemo(() => {
    let data = [...developmentSourceRows];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(row => (
        (row.drugName || "").toLowerCase().includes(q) ||
        (row.company || "").toLowerCase().includes(q) ||
        (row.devCompany || "").toLowerCase().includes(q) ||
        (row.country || "").toLowerCase().includes(q) ||
        (row.brandName || "").toLowerCase().includes(q) ||
        (row.indication || "").toLowerCase().includes(q) ||
        (row.stage || "").toLowerCase().includes(q) ||
        (row.routeOfAdmin || "").toLowerCase().includes(q)
      ));
    }
    if (sortKey) {
      data.sort((a, b) => {
        const av = (a[sortKey] || "").toString().toLowerCase();
        const bv = (b[sortKey] || "").toString().toLowerCase();
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return data;
  }, [developmentSourceRows, search, sortKey, sortDir]);

  const expiryRows = useMemo(() => {
    let data = [...expirySourceRows];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(row => (
        (row.drugName || "").toLowerCase().includes(q) ||
        (row.brandName || "").toLowerCase().includes(q) ||
        (row.country || "").toLowerCase().includes(q) ||
        (row.patentNumber || "").toLowerCase().includes(q) ||
        (row.patentType || "").toLowerCase().includes(q)
      ));
    }
    if (sortKey) {
      data.sort((a, b) => {
        const av = (a[sortKey] || "").toString().toLowerCase();
        const bv = (b[sortKey] || "").toString().toLowerCase();
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return data;
  }, [expirySourceRows, search, sortKey, sortDir]);

  const salesForecastRows = useMemo(() => {
    let data = [...salesSourceRows];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(row => (
        row.drugName.toLowerCase().includes(q) ||
        row.company.toLowerCase().includes(q) ||
        row.country.toLowerCase().includes(q) ||
        row.brandName.toLowerCase().includes(q) ||
        (row.keyTherapyArea || "").toLowerCase().includes(q)
      ));
    }
    if (sortKey) {
      data.sort((a, b) => {
        const av = SALES_FORECAST_YEARS.includes(sortKey) ? a.sales[sortKey] : (a[sortKey] || "").toString().toLowerCase();
        const bv = SALES_FORECAST_YEARS.includes(sortKey) ? b.sales[sortKey] : (b[sortKey] || "").toString().toLowerCase();
        if (typeof av === "number" && typeof bv === "number") return sortDir === "asc" ? av - bv : bv - av;
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return data;
  }, [salesSourceRows, search, sortKey, sortDir]);

  const reviewDesignationRows = useMemo(() => {
    let data = [...reviewSourceRows];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(row => (
        row.drugName.toLowerCase().includes(q) ||
        row.brandName.toLowerCase().includes(q) ||
        row.company.toLowerCase().includes(q) ||
        row.designation.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q) ||
        row.indication.toLowerCase().includes(q)
      ));
    }
    if (sortKey) {
      data.sort((a, b) => {
        const av = (a[sortKey] || "").toString().toLowerCase();
        const bv = (b[sortKey] || "").toString().toLowerCase();
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return data;
  }, [reviewSourceRows, search, sortKey, sortDir]);

  const pageWindow = useCallback((total) => {
    const start = Math.max(1, Math.min(currentPage - 2, Math.max(1, total - 4)));
    return Array.from({ length: Math.min(5, total) }, (_, i) => start + i);
  }, [currentPage]);

  const pagedRows = useCallback((rows, totalRecords) => {
    if (rows.length === 0) return [];
    const start = (currentPage - 1) * rowsPerPage;
    const count = Math.min(rowsPerPage, Math.max(0, totalRecords - start));
    return Array.from({ length: count }, (_, offset) => rows[(start + offset) % rows.length]);
  }, [currentPage, rowsPerPage]);

  const handleRowsPerPageChange = useCallback((event) => {
    setRowsPerPage(Number(event.target.value));
    setCurrentPage(1);
  }, []);

  const rowsPerPageSelect = (
    <select className="filter-select" value={rowsPerPage} onChange={handleRowsPerPageChange} aria-label="Rows per page">
      {DRUG_ROWS_PER_PAGE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  );

  const renderFooterPagination = (totalRecords, totalPageCount, label = `${totalRecords.toLocaleString()} records`) => (
    <div className="pagination">
      <span>{label} &nbsp;·&nbsp; Page {currentPage} of {totalPageCount.toLocaleString()}</span>
      <div className="pag-btns">
        <button className="pag-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>«</button>
        <button className="pag-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}><ChevronL /></button>
        {pageWindow(totalPageCount).map(page => <button key={page} className={`pag-btn${page === currentPage ? " active" : ""}`} onClick={() => setCurrentPage(page)}>{page}</button>)}
        <button className="pag-btn" disabled={currentPage === totalPageCount} onClick={() => setCurrentPage(p => Math.min(totalPageCount, p + 1))}><ChevronR /></button>
        <button className="pag-btn" disabled={currentPage === totalPageCount} onClick={() => setCurrentPage(totalPageCount)}>»</button>
      </div>
    </div>
  );

  const developmentOfficialPages = Math.max(1, Math.ceil(developmentRows.length / rowsPerPage));
  const reviewOfficialPages = Math.max(1, Math.ceil(reviewDesignationRows.length / rowsPerPage));
  const salesOfficialPages = Math.max(1, Math.ceil(salesForecastRows.length / rowsPerPage));
  const expiryOfficialPages = Math.max(1, Math.ceil(expiryRows.length / rowsPerPage));
  const paginatedDevelopmentRows = pagedRows(developmentRows, developmentRows.length);
  const paginatedReviewRows = pagedRows(reviewDesignationRows, reviewDesignationRows.length);
  const paginatedSalesForecastRows = pagedRows(salesForecastRows, salesForecastRows.length);
  const paginatedExpiryRows = pagedRows(expiryRows, expiryRows.length);

  const renderBasicCell = (col, drug) => {
    switch (col.key) {
      case "drugName": return <td key={col.key}><button className="drug-link" onClick={() => { setSelectedDrug(drug); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{drug.drugName}<span className="drug-link-arrow">↗</span></button></td>;
      case "brandName": return <td key={col.key} style={{ fontWeight: 500 }}>{drug.brandName}</td>;
      case "indication": return <td key={col.key} style={{ maxWidth: 180, whiteSpace: "normal", fontSize: 12 }}>{drug.indication}</td>;
      case "stage": return <td key={col.key}>{getStageBadge(drug.stage)}</td>;
      case "innovation": return <td key={col.key}>{drug.innovation === "NME" ? <span className="badge badge-nme">NME</span> : <span className="badge badge-biosimilar">{drug.innovation}</span>}{drug.firstInClass && <span className="badge badge-fic" style={{ marginLeft: 4 }}>FIC</span>}</td>;
      default: return <td key={col.key}>{drug[col.key]}</td>;
    }
  };

  const renderDevCell = (col, row) => {
    switch (col.key) {
      case "drugName": return <td key={col.key}><button className="drug-link" onClick={() => { setSelectedDrug(buildDevelopmentProfile(row.drugName, developmentRows)); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{row.drugName}<span className="drug-link-arrow">↗</span></button></td>;
      case "indication": return <td key={col.key} style={{ maxWidth: 220, whiteSpace: "normal", fontSize: 12 }}>{row.indication}</td>;
      case "stage": return <td key={col.key}>{getStageBadge(row.stage)}</td>;
      case "specificPopulation": return <td key={col.key} style={{ maxWidth: 240, whiteSpace: "normal", fontSize: 12 }}>{row.specificPopulation}</td>;
      default: return <td key={col.key}>{row[col.key]}</td>;
    }
  };

  const renderReviewCell = (col, row) => {
    switch (col.key) {
      case "drugName": return <td key={col.key}><button className="drug-link" onClick={() => { setSelectedDrug(buildReviewDesignationProfile(row.drugName, reviewDesignationRows)); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{row.drugName}<span className="drug-link-arrow">↗</span></button></td>;
      case "designation": return <td key={col.key}><span className={`desig-pill ${getDesigClass(row.designation)}`}>{row.designation}</span></td>;
      case "status": return <td key={col.key} style={{ color: (row.status || "").includes("Approved") ? "var(--green)" : (row.status || "").includes("Withdrawn") ? "var(--red)" : "var(--blue)", fontSize: 11, fontWeight: 500 }}>{row.status}</td>;
      case "indication": return <td key={col.key} style={{ maxWidth: 260, whiteSpace: "normal", fontSize: 12 }}>{row.indication}</td>;
      default: return <td key={col.key}>{row[col.key]}</td>;
    }
  };

  const renderSalesCell = (col, row) => {
    if (SALES_FORECAST_YEARS.includes(col.key)) return <td key={col.key} style={{ color: Number(col.key) >= 2027 ? "var(--amber)" : "var(--green)", fontWeight: 500, textAlign: "right" }}>{(row.sales[col.key] ?? 0).toFixed(2)}</td>;
    switch (col.key) {
      case "drugName": return <td key={col.key}><button className="drug-link" onClick={() => { setSelectedDrug(buildSalesForecastProfile(row.drugName, salesForecastRows)); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{row.drugName}<span className="drug-link-arrow">↗</span></button></td>;
      default: return <td key={col.key}>{row[col.key]}</td>;
    }
  };

  const renderExpiryCell = (col, row) => {
    switch (col.key) {
      case "drugName": return <td key={col.key}><button className="drug-link" onClick={() => { setSelectedDrug(buildExpiryDrugProfile(row.drugName, expiryRows)); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{row.drugName}<span className="drug-link-arrow">↗</span></button></td>;
      default: return <td key={col.key}>{row[col.key]}</td>;
    }
  };

  if (selectedDrug) {
    if (selectedDrug.developmentRows) {
      return <DevelopmentProfile drug={selectedDrug} onBack={() => { setSelectedDrug(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
    }

    if (selectedDrug.reviewRows) {
      return <ReviewDesignationProfile drug={selectedDrug} onBack={() => { setSelectedDrug(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
    }

    if (selectedDrug.salesForecastRows) {
      return <SalesForecastProfile drug={selectedDrug} onBack={() => { setSelectedDrug(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
    }

    if (selectedDrug.expiryRows) {
      return <PatentExpiryProfile drug={selectedDrug} onBack={() => { setSelectedDrug(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
    }

    return (
      <DrugProfile
        drug={selectedDrug}
        onBack={() => { setSelectedDrug(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
      />
    );
  }

  if (activeSubTab === "Development") {
    return (
      <>
        <div className="toolbar development-toolbar">
          <div className="toolbar-info">Showing page <strong>{currentPage}</strong> of <strong>{developmentOfficialPages.toLocaleString()}</strong>, Total Rows : <strong>{developmentRows.length.toLocaleString()}</strong></div>
          <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search drug, company, indication..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} /></div>
          {colsButton}
          {rowsPerPageSelect}
        </div>
        <div className="table-container development-table">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {visibleCols.map(col => (
                    <th key={col.key}>
                      <div className="th-inner">
                        {col.label}
                        <div className="th-actions">
                          <button className={`th-btn${sortKey === col.key ? " active-sort" : ""}`} onClick={() => handleSort(col.key)}><SortIcon dir={sortKey === col.key ? sortDir : null} /></button>
                          <button className="th-btn"><FilterIcon /></button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {developmentRows.length === 0 ? (
                  <tr><td colSpan={visibleCols.length}><div className="empty-state"><div className="empty-icon">🔍</div>No development records match your search criteria</div></td></tr>
                ) : paginatedDevelopmentRows.map((row, index) => (
                  <tr key={`${row.drugName}-${row.country}-${row.indication}-${index}`}>
                    {visibleCols.map(col => renderDevCell(col, row))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {renderFooterPagination(developmentRows.length, developmentOfficialPages)}
        </div>
      </>
    );
  }

  if (activeSubTab === "Review Designation") {
    return (
      <>
        <div className="toolbar review-designation-toolbar">
          <div className="toolbar-info">Showing page <strong>{currentPage}</strong> of <strong>{reviewOfficialPages.toLocaleString()}</strong>, Total Rows : <strong>{reviewDesignationRows.length.toLocaleString()}</strong></div>
          <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search drug, company, designation..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} /></div>
          {colsButton}
          {rowsPerPageSelect}
        </div>
        <div className="table-container review-designation-table">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {visibleCols.map(col => (
                    <th key={col.key}>
                      <div className="th-inner">
                        {col.label}
                        <div className="th-actions">
                          <button className={`th-btn${sortKey === col.key ? " active-sort" : ""}`} onClick={() => handleSort(col.key)}><SortIcon dir={sortKey === col.key ? sortDir : null} /></button>
                          <button className="th-btn"><FilterIcon /></button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reviewDesignationRows.length === 0 ? (
                  <tr><td colSpan={visibleCols.length}><div className="empty-state"><div className="empty-icon">🔍</div>No review designation records match your search criteria</div></td></tr>
                ) : paginatedReviewRows.map((row, index) => (
                  <tr key={`${row.drugName}-${row.designation}-${row.designationDate}-${index}`}>
                    {visibleCols.map(col => renderReviewCell(col, row))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {renderFooterPagination(reviewDesignationRows.length, reviewOfficialPages)}
        </div>
      </>
    );
  }

  if (activeSubTab === "Sales And Forecast") {
    return (
      <>
        <div className="toolbar sales-forecast-toolbar">
          <div className="toolbar-info">Showing page <strong>{currentPage}</strong> of <strong>{salesOfficialPages.toLocaleString()}</strong>, Total Rows : <strong>{salesForecastRows.length.toLocaleString()}</strong></div>
          <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search drug, company, country..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} /></div>
          {colsButton}
          {rowsPerPageSelect}
        </div>
        <div className="table-container sales-forecast-table">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {visibleCols.map(col => (
                    <th key={col.key}>
                      <div className="th-inner">
                        {col.label}
                        <div className="th-actions">
                          <button className={`th-btn${sortKey === col.key ? " active-sort" : ""}`} onClick={() => handleSort(col.key)}><SortIcon dir={sortKey === col.key ? sortDir : null} /></button>
                          <button className="th-btn"><FilterIcon /></button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {salesForecastRows.length === 0 ? (
                  <tr><td colSpan={visibleCols.length}><div className="empty-state"><div className="empty-icon">🔍</div>No sales forecast records match your search criteria</div></td></tr>
                ) : paginatedSalesForecastRows.map((row, index) => (
                  <tr key={`${row.drugName}-${row.country}-${index}`}>
                    {visibleCols.map(col => renderSalesCell(col, row))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {renderFooterPagination(salesForecastRows.length, salesOfficialPages)}
        </div>
      </>
    );
  }

  if (activeSubTab === "Drug Expiry") {
    return (
      <>
        <div className="toolbar expiry-toolbar">
          <div className="toolbar-info">Showing page <strong>{currentPage}</strong> of <strong>{expiryOfficialPages.toLocaleString()}</strong>, Total Rows : <strong>{expiryRows.length.toLocaleString()}</strong></div>
          <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search drug, country, patent..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} /></div>
          {colsButton}
          {rowsPerPageSelect}
        </div>
        <div className="table-container expiry-table">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {visibleCols.map(col => (
                    <th key={col.key}>
                      <div className="th-inner">
                        {col.label}
                        <div className="th-actions">
                          <button className={`th-btn${sortKey === col.key ? " active-sort" : ""}`} onClick={() => handleSort(col.key)}><SortIcon dir={sortKey === col.key ? sortDir : null} /></button>
                          <button className="th-btn"><FilterIcon /></button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expiryRows.length === 0 ? (
                  <tr><td colSpan={visibleCols.length}><div className="empty-state"><div className="empty-icon">🔍</div>No patent expiry records match your search criteria</div></td></tr>
                ) : paginatedExpiryRows.map((row, index) => (
                  <tr key={`${row.drugName}-${row.country}-${row.patentNumber}-${index}`}>
                    {visibleCols.map(col => renderExpiryCell(col, row))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {renderFooterPagination(expiryRows.length, expiryOfficialPages)}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-info">Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>, Total Rows: <strong>{filtered.length.toLocaleString()}</strong></div>
        <div className="search-box"><span className="search-icon"><SearchIcon /></span><input placeholder="Search drug name, company, indication…" value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} /></div>
        <select className="filter-select" value={stageFilter} onChange={e => { setStageFilter(e.target.value); setCurrentPage(1); }}>{stages.map(s => <option key={s}>{s}</option>)}</select>
        <select className="filter-select" value={therapyFilter} onChange={e => { setTherapyFilter(e.target.value); setCurrentPage(1); }}>{therapyAreas.map(s => <option key={s}>{s}</option>)}</select>
        {colsButton}
        {rowsPerPageSelect}
      </div>
      <div className="table-container">
        <div className="table-scroll">
          <table>
            <thead><tr>{visibleCols.map(col => (<th key={col.key}><div className="th-inner">{col.label}<div className="th-actions"><button className={`th-btn${sortKey === col.key ? " active-sort" : ""}`} onClick={() => handleSort(col.key)}><SortIcon dir={sortKey === col.key ? sortDir : null} /></button><button className="th-btn"><FilterIcon /></button></div></div></th>))}</tr></thead>
            <tbody>
              {paginated.length === 0 ? <tr><td colSpan={visibleCols.length}><div className="empty-state"><div className="empty-icon">🔍</div>No drugs match your search criteria</div></td></tr> :
              paginated.map(drug => (
                <tr key={drug.id}>
                  {visibleCols.map(col => renderBasicCell(col, drug))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {renderFooterPagination(filtered.length, totalPages)}
      </div>
    </>
  );
};

export default DrugsPage;
