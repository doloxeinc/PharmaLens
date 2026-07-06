import { useState } from "react";
import { useApiRows } from "../../api/client";

const NEWS_PILL_CLASS = {
  Regulatory: "news-pill-regulatory",
  Pipeline: "news-pill-pipeline",
  Manufacturing: "news-pill-manufacturing",
  Leadership: "news-pill-leadership",
  Earnings: "news-pill-earnings",
  Deal: "news-pill-deal",
};

const NewsPill = ({ type }) => (
  <span className={`news-pill ${NEWS_PILL_CLASS[type] || ""}`}>{type}</span>
);

const NewsPage = () => {
  const NEWS_DATA = useApiRows("/news/");
  const [activeId, setActiveId] = useState(null);
  const activeItem = NEWS_DATA.find(n => n.id === activeId) ?? null;

  return (
    <div>
      <p style={{ fontFamily: "monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: ".12em", color: "var(--gray-400)", marginBottom: 6 }}>
        Pharmalens · News
      </p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 600, color: "var(--gray-800)", marginBottom: 26 }}>
        Life sciences news feed
      </h1>

      <div className="news-grid">
        <div className="news-list-panel">
          <div className="news-list-header">
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, margin: 0 }}>Recent items</h2>
            <span style={{ borderRadius: 20, background: "var(--gray-100)", padding: "2px 8px", fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)" }}>
              {NEWS_DATA.length} items
            </span>
          </div>
          <div>
            {NEWS_DATA.map(n => {
              const active = n.id === activeId;
              return (
                <div
                  key={n.id}
                  className={`news-list-item${active ? " active" : ""}`}
                  onClick={() => setActiveId(n.id)}
                >
                  <button
                    className={`news-id-btn${active ? " active" : ""}`}
                    onClick={(e) => { e.stopPropagation(); setActiveId(n.id); }}
                  >
                    {n.id}
                  </button>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <p className="news-item-headline">{n.headline}</p>
                    <div className="news-item-meta">
                      <span>{n.date}</span>
                      <span>·</span>
                      <span>{n.company}</span>
                      <span>·</span>
                      <NewsPill type={n.type} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!activeItem ? (
          <div className="news-detail-card" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center", color: "var(--gray-400)", fontSize: 13, maxWidth: 220 }}>
              <div style={{ width: 40, height: 40, border: "1.5px dashed var(--gray-300)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 16, margin: "0 auto 10px" }}>i</div>
              <p>Click a news ID on the left to open its full record — company, event type, drug, and indication tags, plus the key news.</p>
            </div>
          </div>
        ) : (
          <div className="news-detail-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)", letterSpacing: ".05em" }}>RECORD {activeItem.id}</span>
              <span style={{ fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)" }}>{activeItem.date}</span>
            </div>
            <div className="news-tag-grid">
              <div>
                <p className="news-tag-cell-label">Company</p>
                <div className="news-tag-cell-value">{activeItem.company}</div>
              </div>
              <div>
                <p className="news-tag-cell-label">Event type</p>
                <div className="news-tag-cell-value"><NewsPill type={activeItem.type} /></div>
              </div>
              <div>
                <p className="news-tag-cell-label">Drug name</p>
                <div className="news-tag-cell-value">{activeItem.drug}</div>
              </div>
              <div>
                <p className="news-tag-cell-label">Indication</p>
                <div className="news-tag-cell-value">{activeItem.indication}</div>
              </div>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 600, lineHeight: 1.2, color: "var(--gray-800)", marginBottom: 14 }}>{activeItem.headline}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--gray-600)", marginBottom: 18 }}>{activeItem.summary}</p>
            <div className="news-detail-actions">
              <span style={{ fontFamily: "monospace", fontSize: 10.5, color: "var(--gray-400)" }}>Source: {activeItem.source}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="news-action-btn">Open company</button>
                <button className="news-action-btn" disabled={activeItem.drug === "—"}>Open drug profile</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer style={{ paddingTop: 26, textAlign: "center", fontFamily: "monospace", fontSize: 11, color: "var(--gray-400)" }}>
        DOLOXE · A UNIFIED VIEW ACROSS COMPANIES · DRUGS · TRIALS · PRICING · DEALS · MANUFACTURING · NEWS — DEMO WORKSPACE, ILLUSTRATIVE DATA
      </footer>
    </div>
  );
};

export default NewsPage;
