export const TRIAL_SUBTABS = [
  "Basic", "Study Design", "Interventions", "Collaborators", "Outcomes",
  "BioMarkers", "Investigators", "Clinical Sites", "Participant Flow", "Adverse Events",
];

export const TRIAL_PROFILE_TABS = [
  { id: "tsec-basic",          label: "Basic" },
  { id: "tsec-design",         label: "Study Design" },
  { id: "tsec-interventions",  label: "Interventions" },
  { id: "tsec-collaborators",  label: "Collaborators" },
  { id: "tsec-outcomes",       label: "Outcomes" },
  { id: "tsec-biomarkers",     label: "BioMarkers" },
  { id: "tsec-investigators",  label: "Investigators" },
  { id: "tsec-sites",          label: "Clinical Sites" },
  { id: "tsec-flow",           label: "Participant Flow" },
  { id: "tsec-ae",             label: "Adverse Events" },
];

export const TRIAL_ROWS_PER_PAGE = 10;
export const BASIC_TRIAL_PAGE_SIZE = 5;

export const BASIC_TRIAL_COLUMNS = [
  { key: "nctId", label: "NCT ID" }, { key: "trialTitle", label: "Trial Title" },
  { key: "officialTitle", label: "Official Title" }, { key: "status", label: "Status" },
  { key: "studyType", label: "Study Type" }, { key: "sponsor", label: "Sponsor" },
  { key: "funder", label: "Funder" }, { key: "phase", label: "Phase" },
  { key: "startDate", label: "Start Date" }, { key: "primaryCompletionDate", label: "Primary Completion" },
];

export const TRIAL_STATUSES = ["All", "Completed", "Recruiting", "Terminated", "Unknown status"];
export const TRIAL_STUDY_TYPES = ["All", "INTERVENTIONAL", "OBSERVATIONAL"];

export const TRIAL_SUBTAB_ENDPOINTS = {
  "Study Design": "/trial-data/study-design",
  Interventions: "/trial-data/interventions",
  Collaborators: "/trial-data/collaborators",
  Outcomes: "/trial-data/outcomes",
  BioMarkers: "/trial-data/biomarkers",
  Investigators: "/trial-data/investigators",
  "Clinical Sites": "/trial-data/clinical-sites",
  "Participant Flow": "/trial-data/participant-flow",
  "Adverse Events": "/trial-data/adverse-events",
};

export const TRIAL_SUBTAB_COLUMNS = {
  Basic: [
    { key: "nctId", label: "NCT ID" }, { key: "trialTitle", label: "Trial Title" },
    { key: "status", label: "Status" }, { key: "studyType", label: "Study Type" },
    { key: "sponsor", label: "Sponsor" }, { key: "phase", label: "Phase" },
    { key: "startDate", label: "Start Date" }, { key: "primaryCompletionDate", label: "Primary Completion" },
  ],
  "Study Design": [
    { key: "nctId", label: "NCT ID" }, { key: "studyType", label: "Study Type" },
    { key: "phases", label: "Phases" }, { key: "allocation", label: "Allocation" },
    { key: "interventionModel", label: "Intervention Model" }, { key: "primaryPurpose", label: "Primary Purpose" },
    { key: "masking", label: "Masking" }, { key: "whoMasked", label: "Who Masked" },
    { key: "enrollmentCount", label: "Enrollment Count" }, { key: "enrollmentType", label: "Enrollment Type" },
    { key: "patientRegistry", label: "Patient Registry" },
  ],
  Interventions: [
    { key: "nctId", label: "NCT ID" }, { key: "type", label: "Type" },
    { key: "name", label: "Name" }, { key: "description", label: "Description" },
    { key: "armGroupLabels", label: "Arm Group Labels" }, { key: "otherNames", label: "Other Names" },
  ],
  Collaborators: [
    { key: "nctId", label: "NCT ID" }, { key: "collaboratorName", label: "Collaborator Name" },
    { key: "collaboratorClass", label: "Collaborator Class" },
  ],
  Outcomes: [
    { key: "nctId", label: "NCT ID" }, { key: "type", label: "Type" },
    { key: "title", label: "Title" }, { key: "description", label: "Description" },
    { key: "createdOn", label: "Created On" },
  ],
  BioMarkers: [
    { key: "nctId", label: "NCT ID" }, { key: "normalizedName", label: "Normalized Name" },
  ],
  Investigators: [
    { key: "nctId", label: "NCT ID" }, { key: "name", label: "Name" },
    { key: "role", label: "Role" }, { key: "phone", label: "Phone" }, { key: "email", label: "Email" },
  ],
  "Clinical Sites": [
    { key: "nctId", label: "NCT ID" }, { key: "facility", label: "Facility" },
    { key: "status", label: "Status" }, { key: "city", label: "City" },
    { key: "state", label: "State" }, { key: "country", label: "Country" },
    { key: "zip", label: "Zip" }, { key: "latitude", label: "Latitude" }, { key: "longitude", label: "Longitude" },
  ],
  "Participant Flow": [
    { key: "nctId", label: "NCT ID" }, { key: "flowId", label: "Flow ID" },
    { key: "dwGroupId", label: "D/W Group ID" }, { key: "withdrawReason", label: "Withdraw Reason" },
    { key: "count", label: "Count" }, { key: "flowGroupId", label: "Flow Group ID" },
    { key: "groupTitle", label: "Group Title" }, { key: "groupDescription", label: "Group Description" },
  ],
  "Adverse Events": [
    { key: "nctId", label: "NCT ID" }, { key: "aeId", label: "AE ID" },
    { key: "freqThreshold", label: "Freq. Threshold" }, { key: "timeFrame", label: "Time Frame" },
    { key: "groupId", label: "Group ID" }, { key: "groupTitle", label: "Group Title" },
    { key: "groupDesc", label: "Group Desc" }, { key: "deathsAffected", label: "Deaths Affected" },
    { key: "deathsAtRisk", label: "Deaths At Risk" }, { key: "seriousAffected", label: "Serious Affected" },
    { key: "seriousAtRisk", label: "Serious At Risk" }, { key: "otherAffected", label: "Other Affected" },
    { key: "otherAtRisk", label: "Other At Risk" },
  ],
};
