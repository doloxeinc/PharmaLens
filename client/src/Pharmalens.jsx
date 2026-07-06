import { useState } from "react";
import { css } from "./styles/globalCss";
import { DRUG_SUBTABS } from "./sections/drugs/constants";
import { TRIAL_SUBTABS } from "./sections/trials/constants";
import DrugsPage from "./sections/drugs/DrugsPage";
import TrialsPage from "./sections/trials/TrialsPage";
import CountryView from "./sections/countries/CountryView";
import DiseaseView from "./sections/diseases/DiseaseView";
import CompaniesPage from "./sections/companies/CompaniesPage";
import DealPage from "./sections/deals/DealPage";
import NewsPage from "./sections/news/NewsPage";

// ─── NAV ITEMS ────────────────────────────────────────────────────────────────
const NAV_ITEMS = ["Drugs", "Disease View", "Companies", "Country View", "Clinical Trials", "Deal View", "News View"];

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState("Drugs");
  const [drugSubTab, setDrugSubTab] = useState("Basic");
  const [trialSubTab, setTrialSubTab] = useState("Basic");
  const [drugSubTabClickId, setDrugSubTabClickId] = useState(0);

  const handleNav = (item) => {
    setActivePage(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubTabClick = (tab) => {
    if (activePage === "Drugs") {
      setDrugSubTab(tab);
      setDrugSubTabClickId(id => id + 1);
    } else {
      setTrialSubTab(tab);
    }
  };

  // Determine which subtabs to show based on active page
  const showSubtabs = activePage === "Drugs" || activePage === "Clinical Trials";
  const currentSubTabs = activePage === "Drugs" ? DRUG_SUBTABS : TRIAL_SUBTABS;
  const currentSubTab = activePage === "Drugs" ? drugSubTab : trialSubTab;

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <nav className="topnav">
          <button className="topnav-logo" onClick={() => handleNav("Drugs")}>
            <div className="topnav-logo-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M2 15c6.667-6 13.333 0 20-6M2 9c6.667 6 13.333 0 20 6"/>
              </svg>
            </div>
            <span className="topnav-brand">DOLOXE</span>
          </button>
          <div className="topnav-links">
            {NAV_ITEMS.map(item => (
              <button key={item} className={`topnav-link${activePage === item ? " active" : ""}`} onClick={() => handleNav(item)}>{item}</button>
            ))}
          </div>
        </nav>

        {/* ── SUBTABS BAR — only on Drugs and Clinical Trials pages ── */}
        {showSubtabs && (
          <div className="subtabs-bar">
            {currentSubTabs.map(tab => (
              <button
                key={tab}
                className={`stab${currentSubTab === tab ? " active" : ""}`}
                onClick={() => handleSubTabClick(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        <div className="page-content">
          {activePage === "Drugs"           && <DrugsPage activeSubTab={drugSubTab} subTabClickId={drugSubTabClickId} />}
          {activePage === "Clinical Trials" && <TrialsPage activeSubTab={trialSubTab} />}
          {activePage === "Country View"    && <CountryView />}
          {activePage === "Disease View"    && <DiseaseView />}
          {activePage === "Companies"       && <CompaniesPage />}
          {activePage === "Deal View"       && <DealPage />}
          {activePage === "News View"       && <NewsPage />}
        </div>
      </div>
    </>
  );
}
