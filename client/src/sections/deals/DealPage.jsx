import { useState } from "react";
import { useApiRows } from "../../api/client";

const DEAL_STATUS_STYLE = {
  Open:      { color: "#059669", border: "#A7F3D0", bg: "#D1FAE5" },
  Closed:    { color: "#64748B", border: "#CBD5E1", bg: "#F1F5F9" },
  Completed: { color: "#1A56DB", border: "#BFDBFE", bg: "#EBF3FF" },
};

const DEAL_DOT_COLOR = { Open: "#059669", Closed: "#64748B", Completed: "#1A56DB" };

function fmtDealDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// Inline SVG icons (replacing lucide-react)
const IcoLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.75">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>
);
const IcoTarget = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.75">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
  </svg>
);
const IcoPill = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.75">
    <path d="M10.5 20.5L3.5 13.5a5 5 0 0 1 7.07-7.07l7 7a5 5 0 0 1-7.07 7.07z"/>
    <line x1="8.5" y1="11.5" x2="15.5" y2="4.5"/>
  </svg>
);
const IcoClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.75">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IcoChevronRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const IcoBriefcase = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.75">
    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
);

const DealInvestorTag = ({ investors }) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? investors : investors.slice(0, 2);
  const remaining = investors.length - visible.length;
  return (
    <div className="deal-tag-chip">
      <IcoBriefcase />
      <span className="deal-tag-label">Investor{investors.length > 1 ? "s" : ""}</span>
      <span className="deal-tag-value">{visible.join(", ")}</span>
      {remaining > 0 && (
        <button className="deal-investor-more" onClick={() => setExpanded(true)}>+{remaining} more</button>
      )}
      {expanded && investors.length > 2 && (
        <button className="deal-investor-more" onClick={() => setExpanded(false)}>show less</button>
      )}
    </div>
  );
};

const DealPage = () => {
  const DEALS = useApiRows("/deals/");
  const [selectedId, setSelectedId] = useState(null);
  const deal = DEALS.find(d => d.id === selectedId) ?? DEALS[0];

  return (
    <div>
      <p style={{ fontFamily: "monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: ".12em", color: "var(--gray-400)", marginBottom: 6 }}>
        Pharmalens · Deals
      </p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 600, color: "var(--gray-800)", marginBottom: 26 }}>
        Biopharma transactions wire
      </h1>
      <div className="deal-root">
      {/* Sidebar */}
      <aside className="deal-sidebar">
        <div className="deal-sidebar-header">
          <h2 className="deal-brand">Recent deals</h2>
          <span style={{ borderRadius: 20, background: "var(--gray-100)", padding: "2px 8px", fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)" }}>
            {DEALS.length} items
          </span>
        </div>
        <div className="deal-list">
          {DEALS.map(d => (
            <div
              key={d.id}
              className={`deal-list-item${d.id === selectedId ? " active" : ""}`}
              onClick={() => setSelectedId(d.id)}
            >
              <span className="deal-status-dot" style={{ background: DEAL_DOT_COLOR[d.status] || "#5c6e73" }} />
              <span className="deal-list-id">{d.id}</span>
              <span className="deal-list-date">{fmtDealDate(d.date)}</span>
              <div className="deal-list-headline">{d.headline}</div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main detail */}
      <div className="deal-detail-card">
        {!deal ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 420, color: "var(--gray-400)", fontFamily: "monospace", fontSize: 13 }}>
            Select a deal to view detail
          </div>
        ) : (
          <div>
            <div className="deal-hdr">
              <div className="deal-ticker-row">
                {(() => {
                  const s = DEAL_STATUS_STYLE[deal.status] || DEAL_STATUS_STYLE.Open;
                  return (
                    <span className="deal-status-badge" style={{ color: s.color, borderColor: s.border, background: s.bg }}>
                      <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: s.color }} />
                      {deal.status}
                    </span>
                  );
                })()}
                <span className="deal-ticker-id">{deal.id}</span>
                <IcoChevronRight />
                <span>{fmtDealDate(deal.date)}</span>
                <IcoChevronRight />
                <span>{deal.territory}</span>
              </div>
              <div className="deal-title">{deal.eventType}</div>
              <div className="deal-parties"><b>{deal.company}</b> &nbsp;×&nbsp; <b>{deal.counterparty}</b></div>
            </div>

            <div className="deal-tag-row">
              <div className="deal-tag-chip"><IcoLayers /><span className="deal-tag-label">Event</span><span className="deal-tag-value">{deal.eventType}</span></div>
              <DealInvestorTag key={deal.id} investors={deal.investor} />
              <div className="deal-tag-chip"><IcoTarget /><span className="deal-tag-label">Indication</span><span className="deal-tag-value">{deal.indication}</span></div>
              <div className="deal-tag-chip"><IcoPill /><span className="deal-tag-label">Drug(s)</span><span className="deal-tag-value">{deal.drugs.join(", ")}</span></div>
              <div className="deal-tag-chip"><IcoClock /><span className="deal-tag-label">Stage</span><span className="deal-tag-value">{deal.stage}</span></div>
            </div>

            <div className="deal-section-label">Deal Economics</div>
            <div className="deal-metrics-grid">
              <div className="deal-metric"><div className="deal-metric-label">Upfront Payment</div><div className="deal-metric-value dm-accent">{deal.upfront}</div></div>
              <div className="deal-metric"><div className="deal-metric-label">Milestone Payments</div><div className="deal-metric-value dm-accent">{deal.milestones}</div></div>
              <div className="deal-metric"><div className="deal-metric-label">Royalty</div><div className="deal-metric-value">{deal.royalty}</div></div>
              <div className="deal-metric"><div className="deal-metric-label">Territory</div><div className="deal-metric-value">{deal.territory}</div></div>
            </div>

            <div className="deal-section-label">Advisors</div>
            <div className="deal-advisors-box">
              <div className="deal-advisor-row"><span className="deal-advisor-side">{deal.company.split(" ")[0]}</span><span className="deal-advisor-role">Financial</span><span className="deal-advisor-name">{deal.financialAdvisor}</span></div>
              <div className="deal-advisor-row"><span className="deal-advisor-side">{deal.company.split(" ")[0]}</span><span className="deal-advisor-role">Legal</span><span className="deal-advisor-name">{deal.legalAdvisor}</span></div>
              <div className="deal-advisor-row"><span className="deal-advisor-side">{deal.counterparty.split(" ")[0]}</span><span className="deal-advisor-role">Financial</span><span className="deal-advisor-name">{deal.counterFinancialAdvisor}</span></div>
              <div className="deal-advisor-row"><span className="deal-advisor-side">{deal.counterparty.split(" ")[0]}</span><span className="deal-advisor-role">Legal</span><span className="deal-advisor-name">{deal.counterLegalAdvisor}</span></div>
            </div>

            <div className="deal-section-label">Summary</div>
            <p className="deal-summary">{deal.summary}</p>
          </div>
        )}
      </div>
    </div>

      <footer style={{ paddingTop: 26, textAlign: "center", fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)" }}>
        DOLOXE · A UNIFIED VIEW ACROSS COMPANIES · DRUGS · TRIALS · PRICING · DEALS · MANUFACTURING · NEWS — DEMO WORKSPACE, ILLUSTRATIVE DATA
      </footer>
    </div>
  );
};

export default DealPage;
