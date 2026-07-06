const CompanyCharts = ({ activeSubTab }) => (
  <div className="company-chart-row">
    <div className="company-chart-card">
      <div className="company-chart-title">{activeSubTab === "Company" ? "Radar Chart" : activeSubTab === "Balance Sheet" ? "Lollipop Chart" : activeSubTab === "Cash Flow" ? "Column Chart" : "Donut Chart"}</div>
      <svg width="100%" height="82" viewBox="0 0 320 82">
        <polygon points="160,10 208,35 190,72 130,72 112,35" fill="#6B5DD3" opacity=".55" stroke="#6B5DD3" />
        <text x="153" y="9" fontSize="10" fill="#64748B">Sales</text><text x="216" y="38" fontSize="10" fill="#64748B">Marketing</text><text x="96" y="38" fontSize="10" fill="#64748B">IT</text><text x="118" y="80" fontSize="10" fill="#64748B">Support</text>
      </svg>
    </div>
    <div className="company-chart-card">
      <div className="company-chart-title">{activeSubTab === "Balance Sheet" ? "Column Chart" : activeSubTab === "Cash Flow" ? "Donut Chart" : "Column Chart"}</div>
      <svg width="100%" height="82" viewBox="0 0 320 82">
        {[58, 40, 16, 28].map((h, i) => <rect key={i} x={30 + i * 70} y={70 - h} width="42" height={h} rx="4" fill={["#6B5DD3", "#58B39F", "#F39A4B", "#5B8FD1"][i]} />)}
        <line x1="20" y1="70" x2="300" y2="70" stroke="#CBD5E1" /><text x="38" y="80" fontSize="9" fill="#64748B">Pharma</text><text x="105" y="80" fontSize="9" fill="#64748B">Biotech</text><text x="178" y="80" fontSize="9" fill="#64748B">Academic</text><text x="253" y="80" fontSize="9" fill="#64748B">CRO</text>
      </svg>
    </div>
    <div className="company-chart-card">
      <div className="company-chart-title">{activeSubTab === "Company Financials" ? "Grouped Bar Chart" : activeSubTab === "Cash Flow" ? "Lollipop Chart" : "Donut Chart"}</div>
      <svg width="100%" height="82" viewBox="0 0 320 82">
        <circle cx="155" cy="42" r="30" fill="none" stroke="#6B5DD3" strokeWidth="14" strokeDasharray="76 190" />
        <circle cx="155" cy="42" r="30" fill="none" stroke="#58B39F" strokeWidth="14" strokeDasharray="58 190" strokeDashoffset="-76" />
        <circle cx="155" cy="42" r="30" fill="none" stroke="#F39A4B" strokeWidth="14" strokeDasharray="28 190" strokeDashoffset="-134" />
        <text x="196" y="22" fontSize="9" fill="#64748B">Pharma</text><text x="88" y="58" fontSize="9" fill="#64748B">Biotech</text><text x="190" y="62" fontSize="9" fill="#64748B">CRO</text>
      </svg>
    </div>
  </div>
);

export default CompanyCharts;
