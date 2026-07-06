export const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0A1628;
    --navy-mid: #122040;
    --blue: #1A56DB;
    --blue-light: #EBF3FF;
    --blue-mid: #3B82F6;
    --accent: #06B6D4;
    --accent-light: #E0F9FD;
    --teal: #0D9488;
    --amber: #D97706;
    --amber-light: #FEF3C7;
    --green: #059669;
    --green-light: #D1FAE5;
    --red: #DC2626;
    --red-light: #FEE2E2;
    --purple: #7C3AED;
    --purple-light: #EDE9FE;
    --orange: #D4580A;
    --orange-light: #FEF0E6;
    --gray-50: #F8FAFC;
    --gray-100: #F1F5F9;
    --gray-200: #E2E8F0;
    --gray-300: #CBD5E1;
    --gray-400: #94A3B8;
    --gray-500: #64748B;
    --gray-600: #475569;
    --gray-700: #334155;
    --gray-800: #1E293B;
    --gray-900: #0F172A;
    --white: #FFFFFF;
    --font-display: 'DM Serif Display', serif;
    --font-body: 'DM Sans', sans-serif;
    --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
    --shadow-lg: 0 12px 32px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.06);
    --radius-sm: 6px;
    --radius-md: 10px;
    --radius-lg: 16px;
    --radius-xl: 24px;
  }

  body { font-family: var(--font-body); background: var(--gray-50); color: var(--gray-800); }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 3px; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* ── TOP NAV ── */
  .topnav {
    background: var(--navy);
    padding: 0 2rem;
    display: flex;
    align-items: center;
    height: 56px;
    gap: 2rem;
    position: sticky;
    top: 0;
    z-index: 200;
    box-shadow: 0 2px 12px rgba(0,0,0,0.3);
    will-change: transform;
  }
  .topnav-logo {
    display: flex; align-items: center; gap: 10px;
    text-decoration: none; cursor: pointer;
    border: none; background: none;
  }
  .topnav-logo-mark {
    width: 32px; height: 32px; background: var(--blue); border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .topnav-logo-mark svg { width: 18px; height: 18px; }
  .topnav-brand { font-family: var(--font-display); font-size: 18px; color: var(--white); letter-spacing: -0.3px; }
  .topnav-brand span { color: var(--accent); }
  .topnav-links { display: flex; gap: 0; margin-left: auto; }
  .topnav-link {
    color: var(--gray-300); font-size: 13px; padding: 0 14px; height: 56px;
    display: flex; align-items: center; text-decoration: none; border-bottom: 2px solid transparent;
    transition: color 0.15s, border-color 0.15s; font-weight: 400; cursor: pointer;
    background: none; border-top: none; border-left: none; border-right: none;
    font-family: var(--font-body);
  }
  .topnav-link:hover { color: var(--white); }
  .topnav-link.active { color: var(--white); border-bottom-color: var(--accent); font-weight: 500; }

  /* ── SUBTABS BAR ── */
  .subtabs-bar {
    background: var(--white);
    border-bottom: 1px solid var(--gray-200);
    padding: 0 2rem;
    display: flex;
    gap: 0;
    overflow-x: auto;
    scrollbar-width: none;
    position: sticky;
    top: 56px;
    z-index: 150;
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
    will-change: transform;
  }
  .subtabs-bar::-webkit-scrollbar { display: none; }
  .stab {
    font-size: 12px;
    font-weight: 500;
    padding: 11px 16px;
    white-space: nowrap;
    cursor: pointer;
    border: none;
    background: none;
    font-family: var(--font-body);
    color: var(--gray-500);
    border-bottom: 2px solid transparent;
    transition: all 0.15s;
  }
  .stab:hover { color: var(--gray-800); }
  .stab.active { color: var(--blue); border-bottom-color: var(--blue); }

  .page-content { flex: 1; padding: 1.5rem 2rem; }

  .toolbar {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 1rem; flex-wrap: wrap;
  }
  .toolbar-info {
    font-size: 12px; color: var(--gray-500);
    background: var(--gray-100); border-radius: var(--radius-sm);
    padding: 5px 12px; border: 1px solid var(--gray-200);
  }
  .toolbar-info strong { color: var(--gray-700); }
  .search-box {
    display: flex; align-items: center; gap: 8px;
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: var(--radius-sm); padding: 6px 12px;
    flex: 1; max-width: 320px; transition: border-color 0.15s;
  }
  .search-box:focus-within { border-color: var(--blue); }
  .search-box input {
    border: none; outline: none; font-size: 13px; font-family: var(--font-body);
    color: var(--gray-700); background: transparent; width: 100%;
  }
  .search-box input::placeholder { color: var(--gray-400); }
  .search-icon { color: var(--gray-400); flex-shrink: 0; }
  .filter-select {
    font-size: 12px; padding: 6px 10px; border: 1px solid var(--gray-200);
    border-radius: var(--radius-sm); background: var(--white); color: var(--gray-600);
    font-family: var(--font-body); cursor: pointer; outline: none;
  }
  .filter-select:focus { border-color: var(--blue); }
  .btn-cols {
    margin-left: auto; display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: var(--gray-500); padding: 6px 12px;
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: var(--radius-sm); cursor: pointer; font-family: var(--font-body);
  }
  .btn-cols.active { border-color: var(--blue); color: var(--blue); }
  .cols-panel-wrap { position: relative; margin-left: auto; }
  .cols-panel {
    position: absolute; right: 0; top: calc(100% + 6px); z-index: 300;
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: var(--radius-md); box-shadow: var(--shadow-md);
    padding: 6px; min-width: 190px; max-height: 340px; overflow-y: auto;
  }
  .cols-panel-header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 4px 8px 8px; border-bottom: 1px solid var(--gray-100); margin-bottom: 4px;
    font-size: 11px; font-weight: 600; color: var(--gray-400); text-transform: uppercase; letter-spacing: .04em;
  }
  .cols-panel-header button {
    font-size: 11px; color: var(--blue); background: none; border: none; cursor: pointer; padding: 0;
  }
  .cols-panel-item {
    display: flex; align-items: center; gap: 8px; padding: 5px 8px;
    border-radius: var(--radius-sm); cursor: pointer; font-size: 12px;
    color: var(--gray-600); user-select: none; white-space: nowrap; width: 100%;
  }
  .cols-panel-item:hover { background: var(--gray-50); }
  .cols-panel-item input[type="checkbox"] { cursor: pointer; accent-color: var(--blue); flex-shrink: 0; }
  .pg-controls { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--gray-500); }
  .pg-sel {
    padding: 4px 8px; border: 1px solid var(--gray-200); border-radius: var(--radius-sm);
    font-size: 11px; font-family: var(--font-body); background: var(--white); color: var(--gray-600);
  }
  .pg-btn {
    height: 26px; min-width: 26px; display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--gray-200); border-radius: var(--radius-sm); background: var(--white);
    cursor: pointer; font-size: 11px; color: var(--gray-500); font-family: var(--font-body);
    padding: 0 6px; transition: all 0.12s;
  }
  .pg-btn:hover:not(:disabled) { border-color: var(--blue); color: var(--blue); }
  .pg-btn.active { background: var(--blue); color: white; border-color: var(--blue); }
  .pg-btn:disabled { opacity: 0.35; cursor: not-allowed; }

  .table-container {
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-sm);
    min-height: 320px;
  }
  .table-scroll { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead { background: var(--gray-50); }
  th {
    text-align: left; padding: 10px 14px; font-weight: 500;
    color: var(--gray-600); font-size: 12px; white-space: nowrap;
    border-bottom: 1px solid var(--gray-200); user-select: none;
  }
  .th-inner { display: flex; align-items: center; gap: 6px; }
  .th-actions { display: flex; align-items: center; gap: 2px; }
  .th-btn {
    background: none; border: none; cursor: pointer; padding: 2px 3px;
    color: var(--gray-400); border-radius: 3px; line-height: 1; transition: all 0.1s; font-size: 11px;
  }
  .th-btn:hover { background: var(--gray-200); color: var(--gray-600); }
  .th-btn.active-sort { color: var(--blue); }
  tbody tr { border-bottom: 1px solid var(--gray-100); transition: background 0.1s; animation: rowIn 0.25s ease both; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--blue-light); }
  td { padding: 10px 14px; color: var(--gray-700); white-space: nowrap; }
  @keyframes rowIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

  .drug-link {
    color: var(--blue); font-weight: 500; text-decoration: none; cursor: pointer;
    background: none; border: none; font-size: 13px; font-family: var(--font-body);
    padding: 0; text-align: left; transition: color 0.15s;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .drug-link:hover { color: var(--navy); text-decoration: underline; }
  .drug-link-arrow { opacity: 0; font-size: 11px; transition: opacity 0.15s, transform 0.15s; }
  .drug-link:hover .drug-link-arrow { opacity: 1; transform: translateX(2px); }

  .nct-link {
    color: var(--blue); font-weight: 600; cursor: pointer; background: none; border: none;
    font-family: var(--font-body); font-size: 12px; padding: 0;
    display: inline-flex; align-items: center; gap: 4px; text-decoration: none; transition: color 0.15s;
  }
  .nct-link:hover { color: var(--navy); text-decoration: underline; }
  .nct-arrow { opacity: 0; font-size: 10px; transition: opacity 0.15s, transform 0.15s; }
  .nct-link:hover .nct-arrow { opacity: 1; transform: translateX(2px); }

  .badge { display: inline-block; font-size: 10px; padding: 2px 8px; border-radius: 20px; font-weight: 500; white-space: nowrap; }
  .badge-approved { background: var(--green-light); color: #065F46; }
  .badge-phase3 { background: var(--blue-light); color: #1D4ED8; }
  .badge-phase2 { background: var(--purple-light); color: var(--purple); }
  .badge-nme { background: var(--amber-light); color: #92400E; }
  .badge-biosimilar { background: #F3F4F6; color: var(--gray-600); }
  .badge-fic { background: var(--accent-light); color: #0E7490; }
  .b-completed { background: var(--green-light); color: #0D5C38; }
  .b-recruiting { background: var(--blue-light); color: #0040A0; }
  .b-terminated { background: var(--red-light); color: #9B1C1C; }
  .b-unknown { background: var(--gray-100); color: var(--gray-500); }
  .b-phase1 { background: var(--purple-light); color: var(--purple); }
  .b-phase2 { background: var(--accent-light); color: #086082; }
  .b-phase3 { background: var(--amber-light); color: var(--amber); }
  .b-industry { background: var(--blue-light); color: #0040A0; }
  .b-nih { background: var(--accent-light); color: var(--teal); }
  .b-other { background: var(--gray-100); color: var(--gray-500); }
  .b-bio { background: var(--green-light); color: #0D5C38; }
  .b-drug { background: var(--orange-light); color: var(--orange); }
  .b-device { background: var(--purple-light); color: var(--purple); }

  .pagination {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-top: 1px solid var(--gray-100);
    font-size: 12px; color: var(--gray-500); flex-wrap: wrap; gap: 8px;
  }
  .pag-btns { display: flex; gap: 4px; }
  .pag-btn {
    width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--gray-200); border-radius: var(--radius-sm);
    background: var(--white); cursor: pointer; font-size: 12px; color: var(--gray-600);
    font-family: var(--font-body); transition: all 0.15s;
  }
  .pag-btn:hover:not(:disabled) { border-color: var(--blue); color: var(--blue); }
  .pag-btn.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
  .pag-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* ── PROFILE ── */
  .profile-page, .profile { animation: fadeUp 0.3s ease; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  .profile-breadcrumb, .breadcrumb {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: var(--gray-500); margin-bottom: 1.25rem; flex-wrap: wrap;
  }
  .profile-breadcrumb button, .breadcrumb button {
    color: var(--blue); cursor: pointer; text-decoration: none; background: none; border: none;
    font-family: var(--font-body); font-size: 12px; padding: 0;
  }
  .profile-breadcrumb button:hover, .breadcrumb button:hover { text-decoration: underline; }
  .crumb-sep, .breadcrumb span { color: var(--gray-300); }

  .profile-header, .ph {
    background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%);
    border-radius: var(--radius-xl); padding: 2rem 2.5rem; margin-bottom: 1.5rem;
    display: flex; gap: 2rem; align-items: flex-start;
    box-shadow: var(--shadow-lg); position: relative; overflow: hidden;
  }
  .profile-header::before, .ph::before {
    content: ''; position: absolute; top: -40px; right: -40px;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%);
    border-radius: 50%;
  }
  .profile-avatar, .ph-icon {
    width: 72px; height: 72px; border-radius: 18px;
    background: rgba(26,86,219,0.4); display: flex; align-items: center;
    justify-content: center; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.15);
  }
  .profile-avatar svg, .ph-icon svg { width: 36px; height: 36px; color: var(--accent); }
  .profile-title, .ph-body { flex: 1; }
  .ph-nct { font-size: 11px; color: rgba(255,255,255,0.5); letter-spacing: 0.05em; margin-bottom: 4px; }
  .profile-drug-name, .ph-title {
    font-family: var(--font-display); font-size: 24px; color: var(--white); line-height: 1.2; margin-bottom: 4px;
  }
  .profile-drug-name span { color: var(--accent); font-style: italic; }
  .ph-official { font-size: 11px; color: rgba(255,255,255,0.55); margin-bottom: 12px; font-style: italic; }
  .profile-subtitle { font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 12px; }
  .profile-badges, .ph-badges { display: flex; gap: 8px; flex-wrap: wrap; }
  .pbadge, .ph-badge { font-size: 11px; padding: 3px 10px; border-radius: 20px; font-weight: 500; }
  .pbadge-blue, .phb-blue { background: rgba(59,130,246,0.25); color: #93C5FD; border: 1px solid rgba(59,130,246,0.3); }
  .pbadge-teal, .phb-cyan { background: rgba(6,182,212,0.2); color: #67E8F9; border: 1px solid rgba(6,182,212,0.3); }
  .pbadge-amber, .phb-amber { background: rgba(217,119,6,0.2); color: #FCD34D; border: 1px solid rgba(217,119,6,0.3); }
  .pbadge-coral, .phb-red { background: rgba(220,38,38,0.2); color: #FCA5A5; border: 1px solid rgba(220,38,38,0.3); }
  .pbadge-purple { background: rgba(124,58,237,0.2); color: #C4B5FD; border: 1px solid rgba(124,58,237,0.3); }
  .phb-green { background: rgba(5,150,105,0.25); color: #6EE7B7; border: 1px solid rgba(5,150,105,0.35); }
  .ph-meta { z-index: 1; display: flex; flex-direction: column; gap: 8px; min-width: 180px; align-self: flex-start; }
  .ph-meta-item { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-md); padding: 8px 14px; }
  .ph-meta-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255,255,255,0.4); margin-bottom: 2px; }
  .ph-meta-val { font-size: 13px; font-weight: 500; color: white; }
  .ph-meta-val.positive { color: #6EE7B7; }
  .ph-meta-val.negative { color: #FCA5A5; }

  /* profile inner scroll-nav tabs — offset accounts for topnav (56) + subtabs (44) */
  .profile-tabs-wrapper {
    position: sticky; top: 100px; z-index: 100;
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }
  .profile-tabs {
    padding: 0 1.5rem; display: flex; gap: 0;
    overflow-x: auto; scrollbar-width: none;
  }
  .profile-tabs::-webkit-scrollbar { display: none; }
  .ptab {
    font-size: 13px; font-weight: 500; padding: 14px 18px;
    cursor: pointer; border: none; background: none;
    color: var(--gray-500); border-bottom: 2px solid transparent;
    font-family: var(--font-body); transition: all 0.2s; white-space: nowrap;
  }
  .ptab:hover { color: var(--gray-800); }
  .ptab.active { color: var(--blue); border-bottom-color: var(--blue); }
  .profile-body {
    background: var(--white); border: 1px solid var(--gray-200); border-top: none;
    border-radius: 0 0 var(--radius-lg) var(--radius-lg);
    padding: 0; margin-bottom: 1.5rem;
  }

  .profile-section { padding: 1.75rem 1.5rem; border-bottom: 1px solid var(--gray-100); }
  .profile-section:last-child { border-bottom: none; }
  .section-title-row { display: flex; align-items: center; gap: 10px; margin-bottom: 1.25rem; }
  .section-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .section-icon.blue { background: var(--blue-light); }
  .section-icon.teal { background: var(--accent-light); }
  .section-icon.amber { background: var(--amber-light); }
  .section-icon.green { background: var(--green-light); }
  .section-icon.purple { background: var(--purple-light); }
  .section-icon.red { background: var(--red-light); }
  .section-icon.gray { background: var(--gray-100); }
  .section-label { font-size: 15px; font-weight: 600; color: var(--gray-800); }

  .info-grid, .ig { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; margin-bottom: 1.5rem; }
  .info-card, .ic { background: var(--gray-50); border: 1px solid var(--gray-100); border-radius: var(--radius-md); padding: 12px 16px; }
  .info-label, .ic-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--gray-400); margin-bottom: 4px; }
  .info-value, .ic-val { font-size: 13px; font-weight: 500; color: var(--gray-800); }

  .desc-box {
    background: var(--gray-50); border-left: 3px solid var(--blue);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    padding: 1rem 1.25rem; font-size: 13px; line-height: 1.7;
    color: var(--gray-600); margin-bottom: 1.5rem;
  }
  .section-heading, .sh {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;
    color: var(--gray-400); font-weight: 500; margin-bottom: 0.75rem;
    padding-bottom: 8px; border-bottom: 1px solid var(--gray-100);
  }

  .profile-table, .pt { width: 100%; border-collapse: collapse; font-size: 12px; }
  .profile-table th, .pt th { background: var(--gray-50); padding: 8px 12px; text-align: left; font-weight: 500; color: var(--gray-500); font-size: 11px; border-bottom: 1px solid var(--gray-200); white-space: nowrap; }
  .profile-table td, .pt td { padding: 9px 12px; border-bottom: 1px solid var(--gray-100); color: var(--gray-700); vertical-align: top; }
  .profile-table tr:last-child td, .pt tr:last-child td { border-bottom: none; }
  .profile-table tr:hover td, .pt tr:hover td { background: var(--blue-light); }

  .sales-bars { display: flex; flex-direction: column; gap: 8px; }
  .sales-row { display: flex; align-items: center; gap: 10px; }
  .sales-year { font-size: 11px; color: var(--gray-400); width: 36px; flex-shrink: 0; text-align: right; }
  .sales-bar-track { flex: 1; background: var(--gray-100); border-radius: 4px; height: 18px; overflow: hidden; }
  .sales-bar-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--blue) 0%, var(--accent) 100%); display: flex; align-items: center; padding-left: 8px; }
  .sales-val { font-size: 10px; color: var(--white); font-weight: 500; white-space: nowrap; }
  .sales-val-out { font-size: 11px; color: var(--gray-600); margin-left: 6px; }

  .desig-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .desig-pill { font-size: 11px; padding: 4px 12px; border-radius: 20px; border: 1px solid; font-weight: 500; }
  .desig-priority { background: var(--amber-light); color: #92400E; border-color: #FCD34D; }
  .desig-breakthrough { background: var(--purple-light); color: var(--purple); border-color: #C4B5FD; }
  .desig-orphan { background: var(--red-light); color: var(--red); border-color: #FCA5A5; }
  .desig-accelerated { background: var(--green-light); color: #065F46; border-color: #6EE7B7; }

  .empty-state, .empty { text-align: center; padding: 3rem 1rem; color: var(--gray-400); font-size: 14px; }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }

  .conf-bar { display: flex; align-items: center; gap: 6px; }
  .conf-track { flex: 1; height: 4px; background: var(--gray-100); border-radius: 2px; overflow: hidden; }
  .conf-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, var(--blue), var(--accent)); }
  .conf-num { font-size: 10px; color: var(--gray-500); width: 30px; text-align: right; }

  .flow-list { display: flex; flex-direction: column; gap: 0; }
  .flow-item { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--gray-100); }
  .flow-item:last-child { border-bottom: none; }
  .flow-num { font-size: 10px; color: var(--gray-400); width: 18px; text-align: right; flex-shrink: 0; }
  .flow-label { font-size: 12px; color: var(--gray-700); flex: 1; }
  .flow-track { width: 180px; height: 14px; background: var(--gray-100); border-radius: 4px; overflow: hidden; flex-shrink: 0; }
  .flow-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--blue-mid), var(--accent)); }
  .flow-pct { font-size: 11px; font-weight: 500; color: var(--blue); width: 40px; text-align: right; flex-shrink: 0; }
  .flow-n { font-size: 11px; color: var(--gray-400); width: 60px; text-align: right; flex-shrink: 0; }

  .ae-freq { font-weight: 500; color: var(--gray-800); }
  .ae-g34 { color: var(--amber); font-weight: 500; }
  .ae-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 5px; }

  .map-placeholder { background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 2rem; text-align: center; color: var(--gray-400); font-size: 12px; }

  .result-box { background: var(--green-light); border: 1px solid #A7F3D0; border-radius: var(--radius-md); padding: 1rem 1.25rem; }
  .result-box-neg { background: var(--gray-50); border-color: var(--gray-200); }
  .result-classification { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.07em; color: var(--green); margin-bottom: 6px; }
  .result-text { font-size: 12px; line-height: 1.7; color: var(--gray-700); }

  .tag-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .tag { font-size: 10px; padding: 3px 10px; border-radius: 20px; background: var(--blue-light); color: #0040A0; border: 1px solid #B3D4FF; font-weight: 500; }
  .ext-link { color: var(--blue); font-size: 11px; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }
  .ext-link:hover { text-decoration: underline; }

  .metric-pos { color: #2F8F56; font-weight: 500; text-align: right; }
  .metric-neg { color: #C94D42; font-weight: 500; text-align: right; }
  .metric-empty { color: var(--gray-300); text-align: right; }
  .year-head { background: #EAF4FB; text-align: center; border-left: 2px solid #7CB7DD; color: var(--gray-700); }
  .year-load {
    background: none; border: none; cursor: pointer; color: var(--blue); font-size: 12px;
    font-family: var(--font-body); font-weight: 600;
  }
  .year-load span { color: var(--gray-400); font-style: italic; font-weight: 400; margin-left: 4px; }
  .company-chart-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 1rem; }
  .company-chart-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 12px 16px; min-height: 118px; box-shadow: var(--shadow-sm); }
  .company-chart-title { font-size: 12px; font-weight: 600; color: var(--gray-700); margin-bottom: 6px; }
  @media (max-width: 900px) { .company-chart-row { grid-template-columns: 1fr; } }

  /* ── COUNTRY + DISEASE VIEW ── */
  .stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 14px; margin-bottom: 1.5rem; }
  .stat-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 1rem 1.25rem; box-shadow: var(--shadow-sm); }
  .stat-val { font-size: 24px; font-weight: 600; color: var(--gray-800); margin-bottom: 2px; }
  .stat-label { font-size: 12px; color: var(--gray-500); }
  .stat-delta { font-size: 11px; font-weight: 500; margin-top: 5px; }
  .stat-delta.up { color: var(--green); }
  .view-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 14px; }
  .view-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 1.25rem; cursor: pointer; transition: border-color .15s, box-shadow .15s, transform .15s; box-shadow: var(--shadow-sm); }
  .view-card:hover { border-color: var(--blue); box-shadow: var(--shadow-md); transform: translateY(-2px); }
  .view-card-title { font-family: var(--font-display); font-size: 18px; color: var(--gray-800); margin-bottom: 4px; display: flex; align-items: center; gap: 8px; }
  .view-card-meta { font-size: 12px; color: var(--gray-400); margin-bottom: 12px; }
  .view-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 12px; }
  .view-kpi { background: var(--gray-50); border: 1px solid var(--gray-100); border-radius: var(--radius-md); padding: 8px 10px; min-width: 0; }
  .view-kpi-value { font-size: 14px; font-weight: 600; color: var(--gray-800); overflow-wrap: anywhere; }
  .view-kpi-label { font-size: 10px; color: var(--gray-400); margin-top: 2px; }
  .view-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .mini-bars { display: flex; flex-direction: column; gap: 8px; }
  .mini-bar-row { display: grid; grid-template-columns: 130px 1fr 70px; gap: 10px; align-items: center; font-size: 12px; color: var(--gray-600); }
  .mini-track { background: var(--gray-100); border-radius: 4px; height: 16px; overflow: hidden; }
  .mini-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--blue), var(--accent)); }
  .two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1rem; }
  @media (max-width: 760px) { .view-kpis { grid-template-columns: repeat(2, 1fr); } .mini-bar-row { grid-template-columns: 1fr; gap: 4px; } }

  /* ── DEAL VIEW ── */
  .deal-root { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.5fr); gap: 22px; align-items: start; }
  @media (max-width: 860px) { .deal-root { grid-template-columns: 1fr; } }
  .deal-sidebar { overflow: hidden; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); background: var(--white); box-shadow: var(--shadow-sm); }
  .deal-sidebar-header { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--gray-200); padding: 16px 18px; }
  .deal-brand { font-family: var(--font-display); font-size: 16px; font-weight: 600; color: var(--gray-800); }
  .deal-list { overflow-y: auto; }
  .deal-list-item { padding: 14px 18px; border-bottom: 1px solid var(--gray-100); cursor: pointer; border-left: 3px solid transparent; transition: background 0.15s, border-color 0.15s; }
  .deal-list-item:last-child { border-bottom: none; }
  .deal-list-item:hover { background: var(--gray-50); }
  .deal-list-item.active { border-left-color: var(--blue); background: var(--blue-light); }
  .deal-list-id { font-family: monospace; font-size: 10.5px; color: var(--blue); letter-spacing: .04em; font-weight: 600; }
  .deal-status-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 6px; }
  .deal-list-date { font-family: monospace; font-size: 10.5px; color: var(--gray-400); float: right; }
  .deal-list-headline { font-size: 13px; line-height: 1.4; margin-top: 6px; color: var(--gray-500); }
  .deal-list-item.active .deal-list-headline { color: var(--gray-800); font-weight: 500; }
  .deal-detail-card { border-radius: var(--radius-lg); border: 1px solid var(--gray-200); background: var(--white); padding: 26px; box-shadow: var(--shadow-sm); position: sticky; top: 70px; }
  .deal-hdr { border-bottom: 1px solid var(--gray-200); padding-bottom: 20px; margin-bottom: 22px; }
  .deal-ticker-row { font-family: monospace; font-size: 11px; color: var(--gray-400); letter-spacing: .08em; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .deal-ticker-id { color: var(--blue); font-weight: 600; }
  .deal-status-badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border: 1px solid; border-radius: 20px; font-family: monospace; font-size: 10px; text-transform: uppercase; letter-spacing: .07em; }
  .deal-title { font-size: 24px; margin: 10px 0 4px; font-weight: 600; line-height: 1.2; font-family: var(--font-display); color: var(--gray-800); }
  .deal-parties { font-size: 14px; color: var(--gray-500); }
  .deal-parties b { color: var(--gray-800); font-weight: 600; }
  .deal-tag-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 26px; }
  .deal-tag-chip { display: flex; align-items: center; gap: 6px; background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: var(--radius-sm); padding: 6px 10px; }
  .deal-tag-label { font-family: monospace; font-size: 9.5px; text-transform: uppercase; letter-spacing: .07em; color: var(--gray-400); }
  .deal-tag-value { font-size: 12.5px; color: var(--gray-800); font-weight: 500; }
  .deal-section-label { font-family: monospace; font-size: 10.5px; text-transform: uppercase; letter-spacing: .1em; color: var(--gray-400); margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
  .deal-section-label::after { content: ""; flex: 1; height: 1px; background: var(--gray-200); }
  .deal-metrics-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 28px; }
  .deal-metric { background: var(--gray-50); border: 1px solid var(--gray-100); border-radius: var(--radius-md); padding: 14px 16px; }
  .deal-metric-label { font-family: monospace; font-size: 10px; text-transform: uppercase; letter-spacing: .06em; color: var(--gray-400); margin-bottom: 6px; }
  .deal-metric-value { font-size: 18px; font-weight: 600; color: var(--gray-800); }
  .deal-metric-value.dm-accent { color: var(--blue); }
  .deal-advisors-box { border: 1px solid var(--gray-200); border-radius: var(--radius-md); margin-bottom: 26px; overflow: hidden; }
  .deal-advisor-row { display: grid; grid-template-columns: 90px 130px 1fr; gap: 10px; padding: 9px 14px; font-size: 12.5px; border-bottom: 1px solid var(--gray-100); align-items: center; }
  .deal-advisor-row:last-child { border-bottom: none; }
  .deal-advisor-row:hover { background: var(--blue-light); }
  .deal-advisor-side { font-family: monospace; font-size: 10px; text-transform: uppercase; color: var(--blue); letter-spacing: .05em; font-weight: 600; }
  .deal-advisor-role { color: var(--gray-400); font-family: monospace; font-size: 11px; }
  .deal-advisor-name { color: var(--gray-800); font-weight: 500; }
  .deal-summary { font-size: 14px; line-height: 1.7; color: var(--gray-600); margin: 0; }
  .deal-investor-more { background: none; font-family: monospace; font-size: 10px; color: var(--blue); cursor: pointer; padding: 2px 6px; border: 1px solid var(--gray-300); border-radius: 20px; letter-spacing: .03em; }
  .deal-investor-more:hover { background: var(--blue-light); border-color: var(--blue); }
  @media (max-width: 860px) { .deal-metrics-grid { grid-template-columns: repeat(2, 1fr); } }

  /* ── NEWS VIEW ── */
  .news-pill { display: inline-flex; align-items: center; border-radius: 20px; padding: 2px 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  .news-pill-regulatory { background: var(--blue-light); color: #1D4ED8; }
  .news-pill-pipeline { background: var(--green-light); color: #065F46; }
  .news-pill-manufacturing { background: var(--amber-light); color: #92400E; }
  .news-pill-leadership { background: var(--purple-light); color: var(--purple); }
  .news-pill-earnings { background: var(--accent-light); color: #0E7490; }
  .news-pill-deal { background: var(--orange-light); color: var(--orange); }
  .news-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.15fr); gap: 22px; align-items: start; }
  @media (max-width: 860px) { .news-grid { grid-template-columns: 1fr; } }
  .news-list-panel { overflow: hidden; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); background: var(--white); box-shadow: var(--shadow-sm); }
  .news-list-header { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--gray-200); padding: 16px 18px; }
  .news-list-item { display: flex; gap: 12px; border-bottom: 1px solid var(--gray-100); padding: 14px 18px; cursor: pointer; border-left: 3px solid transparent; transition: background 0.15s, border-color 0.15s; }
  .news-list-item:last-child { border-bottom: none; }
  .news-list-item:hover { background: var(--gray-50); }
  .news-list-item.active { border-left-color: var(--blue); background: var(--blue-light); }
  .news-id-btn { flex-shrink: 0; white-space: nowrap; border-radius: var(--radius-sm); border: 1px solid var(--gray-200); padding: 3px 7px; font-size: 11px; font-weight: 600; font-family: monospace; color: var(--blue); background: var(--white); cursor: pointer; height: fit-content; transition: all 0.15s; }
  .news-id-btn.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
  .news-item-headline { font-size: 13.5px; font-weight: 600; line-height: 1.3; color: var(--gray-800); margin: 0; }
  .news-item-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 10.5px; color: var(--gray-400); margin-top: 4px; font-family: monospace; }
  .news-detail-card { min-height: 420px; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); background: var(--white); padding: 26px; box-shadow: var(--shadow-sm); position: sticky; top: 70px; }
  .news-tag-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; border-radius: var(--radius-md); background: var(--gray-100); padding: 16px; margin-bottom: 20px; }
  .news-tag-cell-label { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gray-400); margin-bottom: 5px; font-family: monospace; }
  .news-tag-cell-value { font-size: 13px; font-weight: 600; color: var(--gray-800); word-break: break-word; line-height: 1.3; }
  .news-detail-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--gray-200); padding-top: 14px; }
  .news-action-btn { border-radius: var(--radius-md); border: 1px solid var(--gray-200); background: var(--white); padding: 6px 12px; font-size: 12px; font-weight: 600; color: var(--blue); cursor: pointer; font-family: var(--font-body); transition: border-color 0.15s; }
  .news-action-btn:hover { border-color: var(--blue); }
  .news-action-btn:disabled { opacity: 0.4; cursor: not-allowed; }
`;
