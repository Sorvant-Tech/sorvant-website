export type ComplianceStatus =
  | "Compliant"
  | "Needs attention"
  | "Non-compliant"
  | "Under review";

export interface ComplianceStatusDatum {
  status: ComplianceStatus;
  count: number;
  percentage: number;
  fill: string;
}

export interface RegulatoryUpdateItem {
  id: string;
  title: string;
  regulator: string;
  date: string;
  impactStatus: "High Impact" | "Medium Impact" | "Informational";
}

export interface RemediationTaskItem {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  status: "In Progress" | "Overdue" | "Pending Review" | "Completed";
}

export interface OrganisationDashboardData {
  id: string;
  name: string;
  sector: string;
  licenceType: string;
  kpis: {
    totalObligations: number;
    applicableObligations: number;
    pendingReviews: number;
    overdueTasks: number;
  };
  statusBreakdown: ComplianceStatusDatum[];
  recentUpdates: RegulatoryUpdateItem[];
  remediationTasks: RemediationTaskItem[];
}

/**
 * Returns a date string that is guaranteed to be at least `minMonthsAhead`
 * months in the future from today. Year rollover is handled automatically.
 *
 * @param day          Desired day of month (1-31)
 * @param monthOffset  Extra months to add on top of the minimum (default 0)
 * @param minMonthsAhead  Minimum months into the future (default 1)
 * @param prefix       Optional prefix ("Effective ", "Published ", etc.)
 */
function futureDate(
  day: number,
  monthOffset = 0,
  minMonthsAhead = 1,
  prefix = ""
): string {
  const now = new Date();
  const target = new Date(now);

  // Start from the first day of the month that is at least minMonthsAhead away
  target.setDate(1);
  target.setMonth(now.getMonth() + minMonthsAhead + monthOffset);

  // Clamp day to a safe value for the target month
  const daysInMonth = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0
  ).getDate();
  target.setDate(Math.min(day, daysInMonth));

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const formatted = `${String(target.getDate()).padStart(2, "0")} ${
    months[target.getMonth()]
  } ${target.getFullYear()}`;

  return prefix ? `${prefix}${formatted}` : formatted;
}

export const ORGANISATIONS_DATA: OrganisationDashboardData[] = [
  {
    id: "accrapay",
    name: "AccraPay Financial Services Ltd",
    sector: "Financial Services",
    licenceType: "Dedicated Electronic Money Issuer (DEMI)",
    kpis: {
      totalObligations: 312,
      applicableObligations: 184,
      pendingReviews: 14,
      overdueTasks: 3,
    },
    statusBreakdown: [
      { status: "Compliant", count: 138, percentage: 75, fill: "var(--chart-compliant)" },
      { status: "Needs attention", count: 24, percentage: 13, fill: "var(--chart-attention)" },
      { status: "Under review", count: 16, percentage: 9, fill: "var(--chart-review)" },
      { status: "Non-compliant", count: 6, percentage: 3, fill: "var(--chart-critical)" },
    ],
    recentUpdates: [
      {
        id: "upd-1",
        title: "Cyber & Information Security Directive — Incident Reporting Window",
        regulator: "Bank of Ghana (BoG)",
        date: futureDate(15, 0, 1, "Effective "),
        impactStatus: "High Impact",
      },
      {
        id: "upd-2",
        title: "Data Protection Registration Renewal & DPO Attestation Notice",
        regulator: "Data Protection Commission (DPC)",
        date: futureDate(4, 0, 1, "Published "),
        impactStatus: "Medium Impact",
      },
      {
        id: "upd-3",
        title: "CII Directive — Annual Vulnerability Assessment Filing",
        regulator: "Cyber Security Authority (CSA)",
        date: futureDate(1, 1, 1, "Effective "),
        impactStatus: "High Impact",
      },
    ],
    remediationTasks: [
      {
        id: "tsk-1",
        title: "Update 24-hour BoG cyber incident escalation SOP",
        owner: "Kwame Mensah",
        dueDate: futureDate(18),
        status: "In Progress",
      },
      {
        id: "tsk-2",
        title: "Upload Q4 AML/CFT transaction monitoring audit evidence",
        owner: "Abena Osei",
        dueDate: futureDate(10),
        status: "Overdue",
      },
      {
        id: "tsk-3",
        title: "Complete DPC annual data processing inventory review",
        owner: "Kojo Boateng",
        dueDate: futureDate(29),
        status: "Pending Review",
      },
      {
        id: "tsk-4",
        title: "Verify tier-3 KYC threshold controls in core ledger",
        owner: "Efua Appiah",
        dueDate: futureDate(5),
        status: "Completed",
      },
    ],
  },
  {
    id: "goldcoast-telco",
    name: "GoldCoast Communications Ltd",
    sector: "Telecommunications & ICT",
    licenceType: "Network & Electronic Communications Licence",
    kpis: {
      totalObligations: 248,
      applicableObligations: 142,
      pendingReviews: 9,
      overdueTasks: 2,
    },
    statusBreakdown: [
      { status: "Compliant", count: 109, percentage: 77, fill: "var(--chart-compliant)" },
      { status: "Needs attention", count: 17, percentage: 12, fill: "var(--chart-attention)" },
      { status: "Under review", count: 12, percentage: 8, fill: "var(--chart-review)" },
      { status: "Non-compliant", count: 4, percentage: 3, fill: "var(--chart-critical)" },
    ],
    recentUpdates: [
      {
        id: "upd-4",
        title: "Quality of Service (QoS) Key Performance Indicator Thresholds",
        regulator: "National Communications Authority (NCA)",
        date: futureDate(1, 1, 1, "Effective "),
        impactStatus: "High Impact",
      },
      {
        id: "upd-5",
        title: "SIM Registration Biometric Audit Guidelines",
        regulator: "National Communications Authority (NCA)",
        date: futureDate(22, 0, 1, "Published "),
        impactStatus: "Medium Impact",
      },
      {
        id: "upd-6",
        title: "Sectoral CERT Incident Coordination Protocol",
        regulator: "Cyber Security Authority (CSA)",
        date: futureDate(10, 1, 1, "Effective "),
        impactStatus: "Informational",
      },
    ],
    remediationTasks: [
      {
        id: "tsk-5",
        title: "Submit Greater Accra & Ashanti QoS drive-test logs",
        owner: "Yaw Darko",
        dueDate: futureDate(19),
        status: "In Progress",
      },
      {
        id: "tsk-6",
        title: "Remediate subscriber consent retention gap on portal",
        owner: "Nana Ama Serwaa",
        dueDate: futureDate(8),
        status: "Overdue",
      },
      {
        id: "tsk-7",
        title: "Review CSA annual penetration test attestation",
        owner: "Fiifi Coleman",
        dueDate: futureDate(30),
        status: "Pending Review",
      },
    ],
  },
  {
    id: "volta-energy",
    name: "Volta Grid & Energy Services",
    sector: "Energy & Utilities",
    licenceType: "Electricity Distribution & Supply Licence",
    kpis: {
      totalObligations: 196,
      applicableObligations: 118,
      pendingReviews: 11,
      overdueTasks: 1,
    },
    statusBreakdown: [
      { status: "Compliant", count: 88, percentage: 75, fill: "var(--chart-compliant)" },
      { status: "Needs attention", count: 15, percentage: 13, fill: "var(--chart-attention)" },
      { status: "Under review", count: 11, percentage: 9, fill: "var(--chart-review)" },
      { status: "Non-compliant", count: 4, percentage: 3, fill: "var(--chart-critical)" },
    ],
    recentUpdates: [
      {
        id: "upd-7",
        title: "Grid Code Reliability & Outage Reporting Amendments",
        regulator: "Energy Commission",
        date: futureDate(1, 1, 1, "Effective "),
        impactStatus: "High Impact",
      },
      {
        id: "upd-8",
        title: "Occupational Safety & Substation Inspection Circular",
        regulator: "Energy Commission",
        date: futureDate(18, 0, 1, "Published "),
        impactStatus: "Medium Impact",
      },
      {
        id: "upd-9",
        title: "Tier-2 Pension Contribution Remittance Compliance Notice",
        regulator: "National Pensions Regulatory Authority (NPRA)",
        date: futureDate(1, 1, 1, "Effective "),
        impactStatus: "Informational",
      },
    ],
    remediationTasks: [
      {
        id: "tsk-8",
        title: "Calibrate quarterly feeder reliability reporting template",
        owner: "Kofi Asante",
        dueDate: futureDate(22),
        status: "In Progress",
      },
      {
        id: "tsk-9",
        title: "Upload Takoradi substation safety inspection certificates",
        owner: "Esi Sackey",
        dueDate: futureDate(11),
        status: "Overdue",
      },
      {
        id: "tsk-10",
        title: "Verify contractor HSE compliance records",
        owner: "Samuel Tetteh",
        dueDate: futureDate(3, 1),
        status: "Pending Review",
      },
    ],
  },
];

export const GHANA_REGULATORS = [
  {
    abbr: "BoG",
    name: "Bank of Ghana",
    domain: "Banking, Payment Systems & Fintech",
  },
  {
    abbr: "SEC",
    name: "Securities and Exchange Commission",
    domain: "Capital Markets & Asset Management",
  },
  {
    abbr: "NIC",
    name: "National Insurance Commission",
    domain: "Insurance & Reinsurance",
  },
  {
    abbr: "NCA",
    name: "National Communications Authority",
    domain: "Telecommunications & Spectrum",
  },
  {
    abbr: "DPC",
    name: "Data Protection Commission",
    domain: "Privacy & Personal Data Governance",
  },
  {
    abbr: "CSA",
    name: "Cyber Security Authority",
    domain: "Critical Information Infrastructure & Cyber",
  },
  {
    abbr: "NPRA",
    name: "National Pensions Regulatory Authority",
    domain: "Pensions & Mandatory Contributions",
  },
  {
    abbr: "FDA",
    name: "Food and Drugs Authority",
    domain: "Healthcare, Pharma & Consumer Safety",
  },
  {
    abbr: "EC",
    name: "Energy Commission",
    domain: "Electricity, Natural Gas & Renewables",
  },
  {
    abbr: "MC",
    name: "Minerals Commission",
    domain: "Mining Operations & Licensing",
  },
  {
    abbr: "PC",
    name: "Petroleum Commission",
    domain: "Upstream Petroleum & Local Content",
  },
];

export interface AiExtractionReviewItem {
  id: string;
  documentName: string;
  regulator: string;
  sourceReference: string;
  extractedRequirement: string;
  suggestedObligation: string;
  classification: string;
  confidence: number;
  initialStatus: "Pending Human Review" | "Approved" | "Changes Requested";
}

export const AI_REVIEW_ITEMS: AiExtractionReviewItem[] = [
  {
    id: "ai-1",
    documentName: "BoG Cyber & Information Security Directive (2018 / Revised Guidelines)",
    regulator: "Bank of Ghana (BoG)",
    sourceReference: "Section 14.2(b) — Incident Notification & Escalation",
    extractedRequirement:
      "Regulated financial institutions must notify the Bank of Ghana of any material cyber security incident within 24 hours of detection and submit a formal root-cause report within 14 business days.",
    suggestedObligation:
      "Establish a 24-hour BoG incident notification workflow and 14-day post-incident root-cause reporting control owned by the CISO.",
    classification: "Cyber Resilience · Incident Reporting",
    confidence: 96,
    initialStatus: "Pending Human Review",
  },
  {
    id: "ai-2",
    documentName: "Data Protection Act, 2012 (Act 843) — Compliance Checklist",
    regulator: "Data Protection Commission (DPC)",
    sourceReference: "Section 46 & Section 58 — Registration & Data Processor Controls",
    extractedRequirement:
      "Every data controller shall register with the Commission, renew registration biennially, and ensure written contracts bind third-party data processors to equivalent security safeguards.",
    suggestedObligation:
      "Maintain active DPC registration certificate and enforce standard Data Processing Addendum (DPA) across all vendor contracts.",
    classification: "Data Privacy · Third-Party Governance",
    confidence: 94,
    initialStatus: "Pending Human Review",
  },
];
