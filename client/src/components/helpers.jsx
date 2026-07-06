export const getStageBadge = (stage) => {
  if (stage.toLowerCase().includes("approved")) return <span className="badge badge-approved">{stage}</span>;
  if (stage.toLowerCase().includes("iii")) return <span className="badge badge-phase3">Phase III</span>;
  if (stage.toLowerCase().includes("ii")) return <span className="badge badge-phase2">Phase II</span>;
  return <span className="badge">{stage}</span>;
};

export const getDesigClass = (d) => {
  if (d.includes("Priority")) return "desig-priority";
  if (d.includes("Breakthrough")) return "desig-breakthrough";
  if (d.includes("Orphan")) return "desig-orphan";
  if (d.includes("Accelerated")) return "desig-accelerated";
  return "";
};

export const statusBadge = (s) => {
  const map = { "Completed": "b-completed", "Recruiting": "b-recruiting", "Terminated": "b-terminated", "Unknown status": "b-unknown" };
  return <span className={`badge ${map[s] || "b-unknown"}`}>{s}</span>;
};

export const phaseBadge = (p) => {
  const map = { "Phase I": "b-phase1", "Phase II": "b-phase2", "Phase III": "b-phase3" };
  return <span className={`badge ${map[p] || "b-phase1"}`}>{p}</span>;
};

export const funderBadge = (f) => {
  const map = { "INDUSTRY": "b-industry", "NIH": "b-nih" };
  return <span className={`badge ${map[f] || "b-other"}`}>{f}</span>;
};

export const intBadge = (t) => {
  const map = { "BIOLOGICAL": "b-bio", "DRUG": "b-drug", "DEVICE": "b-device" };
  return <span className={`badge ${map[t] || "b-other"}`}>{t}</span>;
};
