/**
 * Customer names shown in the homepage "Trusted by" marquee.
 *
 * To add customers, append names to CUSTOMER_SOURCE — nothing else needs to
 * change. Names are displayed exactly as written here (spelling, capitalisation
 * and Tamil script are preserved; do not "fix" them).
 *
 * CUSTOMER_SOURCE is the untouched list as supplied. Only EXACT duplicate
 * strings are removed for display (see UNIQUE_CUSTOMERS); the source list is
 * never mutated.
 *
 * This is the supplied sample, not the full 300+ customer base.
 */
export const CUSTOMER_SOURCE: readonly string[] = [
  "A2VJ FINANCE",
  "Atal ji",
  "Attu Finance",
  "Srishti Group Finance",
  "Iswarya Finance",
  "JS ENTERPRISE AND SOLUTIONS",
  "Karnataka Finance",
  "KARTHICK AND CO",
  "Kavery Finance",
  "Kira Finance",
  "Kopuram Financial Service",
  "Lakshmi Finance",
  "Madura-Finance",
  "MURUGAPPA FINANCIAL SERVIC",
  "Muthu Finance",
  "Naveen Finance",
  "Nethaji Collections",
  "Raja Enterprises",
  "NKP Rajaghiri Head Office",
  "Renga finance",
  "RK Captital Finserv",
  "RO FINANCIAL ASSOCIATES",
  "RS Finance",
  "Sashti Food Cart",
  "Siva Selvi Finance",
  "SRI AGNIMARI FINANCE LIMITED",
  "SRI AZHAGU MALAYAN FINANCIAL SERVICE",
  "Sri Angalamman Finance Tiruppur",
  "Sri Ashish Finance",
  "Sri Sai Finance Kumbakonam",
  "Sri Senthil Andavar Finance",
  "Sri Virutcham Nityagam",
  "Sristy Money Land J M D",
  "SRJ SPM Financial Services",
  "Swara Enterprises",
  "Tamil Finance",
  "TMS Finance",
  "UK EASY Micro Credit Pvt",
  "BABA saving chit fund private limited",
  "Camera Ghar Rentals",
  "Forttune Chits (P) Ltd",
  "HELAN FINANCE",
  "Kandhavelaanamakkal",
  "Kopudai Finance",
  "KS Finance",
  "Maha lakshmi-Chits",
  "Mangai Finance",
  "Mariamman Finance",
  "Muthaar Micro Finance",
  "MVS ULTRA LINK",
  "MyVGP MURUGANMOTORS& FINANACE",
  "Nallan Finance",
  "Nivethana painash",
  "Prajuna Auto Finance",
  "ROALUX MARKETING",
  "Sai finance",
  "SANDAL FOUNDATION",
  "Sawaardha Small Finance Private Limited",
  "SBA CHITS AND FUNDS PRIVATE LIMITED",
  "Shree shayam finance",
  "SHRIBAVI Electronicz",
  "SLV finance",
  "SMART CREDIT",
  "Sneham Auto finance",
  "SRI LAKSHMI FINANCE",
  "Sri Makara Finance",
  "SRI SENTHUR FINANCIAL SERVICES",
  "Sri Venkateswara Finance Kumbakonam",
  "Sun finance",
  "SVAF Auto Finance",
  "Tiger Groups",
  "tirumurugan finance",
  "Veer Finance",
  "Vs finances services",
  "Yazhan Finance",
  "AR FINANCE",
  "ARULMIGU SUBRAMANIYA SWAMY",
  "ASHITHA FINANCE",
  "AUREX CAPITAL FINANCE",
  "Gmb groups Lakshmi finance",
  "HERITAGE BLISS GROWTH FOUNDATION",
  "KMJ ANUSHAMITHRAA MRIGAYA ENTERPRISES",
  "LMF FINANCIAL SERVICES",
  "LMF SMALL CREDIT FINANCIAL SERVICES",
  "MK Finance",
  "MSK Finance",
  "Murugan Finance",
  "NAN MUYARCHI WOMENS FOUNDATION",
  "NORTHERN VICTORY AGENCIES PVT LTD",
  "OM DHANALAKSHMI FINANCE",
  "Rithanya Shree Finance",
  "Sashti finance",
  "SB FINANCE",
  "SHAKTI KRUPA FINANCE",
  "SM Finance",
  "SM UDAYAM FINANCE",
  "SRI BALAJI AGENCIES",
  "SRI KRISHNA FINANCE",
  "SRI MANJUNATHA FAINENCE",
  "Sri Sangalakshmi Finance",
  "SRI SELLAKUMAR FINANCE",
  "SRI SENDHUR SENTHIL ANDAVAN FINANCIERS",
  "Sri Venkateswara Finance",
  "ஸ்ரீ விநாயகா சீட்ஸ்",
  "CKP Smart saving",
  "VENKATESHWARA FINANCE",
  "Viraj Monenylenders",
  "Vishubh Finance",
  "Aarthi Gold Finance",
  "Sree Guhan Finance",
  "Nakshatra Finance",
  "Om Shree Auto Finance",
  "Sri Murugan Finance",
];

/** Exact-duplicate removal only (case, spacing and spelling are significant). */
export const UNIQUE_CUSTOMERS: readonly string[] = Array.from(new Set(CUSTOMER_SOURCE));

/**
 * Deals names round-robin into `count` rows so every row gets a similar mix and
 * length, and each name appears in exactly one row.
 */
export function splitIntoRows(names: readonly string[], count: number): string[][] {
  const rows: string[][] = Array.from({ length: count }, () => []);
  names.forEach((name, i) => rows[i % count].push(name));
  return rows;
}
