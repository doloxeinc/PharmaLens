export const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

export const DNAIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 15c6.667-6 13.333 0 20-6M2 9c6.667 6 13.333 0 20 6M4 4c-1.333 2-1.333 4 0 6M20 4c1.333 2 1.333 4 0 6M4 14c-1.333 2-1.333 4 0 6M20 14c1.333 2 1.333 4 0 6"/>
  </svg>
);

export const FlaskIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 3h6M9 3v8l-4.5 7.5A2 2 0 006.24 21h11.52a2 2 0 001.74-2.5L15 11V3M9 3h6"/>
    <path d="M6.5 16h11" strokeDasharray="2 2"/>
  </svg>
);

export const BuildingIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M6 21V4a1 1 0 011-1h10a1 1 0 011 1v17M6 21h12M6 21H4m14 0h2M9 7h1M9 11h1M9 15h1M14 7h1M14 11h1M14 15h1"/>
  </svg>
);

export const ColsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
);

export const SortIcon = ({ dir }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
    {dir === "asc" ? <path d="M5 1L9 8H1z"/> : dir === "desc" ? <path d="M5 9L1 2H9z"/> : <><path d="M5 1L8 4H2z" opacity=".4"/><path d="M5 9L2 6H8z" opacity=".4"/></>}
  </svg>
);

export const FilterIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

export const ChevronL = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
);

export const ChevronR = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
);

export const ExtIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export const PinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
