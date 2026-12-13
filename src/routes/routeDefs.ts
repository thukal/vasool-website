import type { ComponentType } from "react";
import { posts, pageCount } from "../lib/blog";

export interface RouteDef {
  path: string;
  importer: () => Promise<{ default: ComponentType }>;
}

// One concrete route per markdown post (plus the /blog index). Concrete paths
// — not a "/blog/:slug" pattern — are required so main.tsx can resolve the
// initial route synchronously for hydration, and so every post is enumerable
// for prerendering. BlogPost reads the slug from the URL itself. Adding a
// post is just dropping a .md file in src/content/blog/ (see src/lib/blog.ts).
const blogRoutes: RouteDef[] = [
  { path: "/blog", importer: () => import("../pages/Blog") },
  // /blog is page 1; pages 2..N are concrete routes so each prerenders with
  // real post links. Derived from pageCount, so adding a post that spills
  // onto a new page needs no edit here.
  ...Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) => ({
    path: `/blog/page/${i + 2}`,
    importer: () => import("../pages/Blog"),
  })),
  ...posts.map((post) => ({
    path: `/blog/${post.slug}`,
    importer: () => import("../pages/BlogPost"),
  })),
];

// Single source of truth for the site's routes. ClientRoutes.tsx code-splits
// each page behind React.lazy(); ServerRoutes.tsx resolves every importer
// eagerly (see resolveServerRoutes) so prerendering — which uses
// renderToString and can't wait on Suspense — always gets full page markup.
export const routeDefs: RouteDef[] = [
  { path: "/", importer: () => import("../pages/Index") },
  { path: "/ta", importer: () => import("../pages/Index") },
  { path: "/privacy", importer: () => import("../pages/PrivacyPolicy") },
  { path: "/terms", importer: () => import("../pages/TermsOfService") },
  { path: "/security", importer: () => import("../pages/Security") },
  { path: "/about", importer: () => import("../pages/AboutUs") },
  { path: "/features", importer: () => import("../pages/Features") },
  { path: "/ta/features", importer: () => import("../pages/Features") },
  { path: "/loan-types", importer: () => import("../pages/LoanTypes") },
  { path: "/ta/loan-types", importer: () => import("../pages/LoanTypes") },
  { path: "/staff-tools", importer: () => import("../pages/StaffTools") },
  { path: "/ta/staff-tools", importer: () => import("../pages/StaffTools") },
  { path: "/pricing", importer: () => import("../pages/Pricing") },
  { path: "/ta/pricing", importer: () => import("../pages/Pricing") },
  { path: "/compare", importer: () => import("../pages/Compare") },
  { path: "/ta/compare", importer: () => import("../pages/Compare") },
  { path: "/loan-collection-app", importer: () => import("../pages/solutions/LoanCollectionApp") },
  { path: "/daily-collection-app", importer: () => import("../pages/solutions/DailyCollectionApp") },
  { path: "/voice-entry-collection-app", importer: () => import("../pages/solutions/VoiceEntryCollectionApp") },
  // The cross-market counterpart to the India-focused voice page above: voice
  // capture plus maker-checker, positioned once for every supported country.
  { path: "/voice-approval-workflow", importer: () => import("../pages/solutions/VoiceApprovalWorkflow") },
  { path: "/weekly-collection-app", importer: () => import("../pages/solutions/WeeklyCollectionApp") },
  // Rental is a product line of its own: the owner lends nothing, so the
  // page sells a deposit + repeating rent model rather than a loan balance.
  { path: "/product-loan-app", importer: () => import("../pages/solutions/ProductLoanApp") },
  { path: "/rental-collection-app", importer: () => import("../pages/solutions/RentalCollectionApp") },
  // Gold loan: the pledge register and custody lifecycle are what distinguish
  // it from the rest of the book, so it gets its own page rather than a
  // section on /loan-types.
  { path: "/gold-loan-software", importer: () => import("../pages/solutions/GoldLoanSoftware") },
  // Deposits run the other way to lending — money the customer leaves with
  // the business — so they get their own page rather than a loan-type section.
  { path: "/fd-rd-software", importer: () => import("../pages/solutions/FdRdSoftware") },
  { path: "/diwali-chit-app", importer: () => import("../pages/solutions/DiwaliChitApp") },
  // Scheduled pickup rounds: the obligation is the visit frequency, not an
  // amount owed, so it is sold on routes and visits rather than collections.
  { path: "/shop-visit-tracking-app", importer: () => import("../pages/solutions/ShopVisitTrackingApp") },
  { path: "/monthly-finance-app", importer: () => import("../pages/solutions/MonthlyFinanceApp") },
  { path: "/line-management-app", importer: () => import("../pages/solutions/LineManagementApp") },
  { path: "/kandhu-vatti-app", importer: () => import("../pages/solutions/KandhuVattiApp") },
  { path: "/byaj-wasooli-app", importer: () => import("../pages/solutions/ByajWasooliApp") },
  { path: "/ugrani-app", importer: () => import("../pages/solutions/UgraniApp") },
  { path: "/self-hosted-loan-software", importer: () => import("../pages/solutions/SelfHostedLoanSoftware") },
  { path: "/white-label-loan-app", importer: () => import("../pages/solutions/WhiteLabelLoanApp") },
  { path: "/chit-fund-and-lending-app", importer: () => import("../pages/solutions/ChitFundAndLendingApp") },
  { path: "/nbfc-loan-management", importer: () => import("../pages/solutions/NbfcLoanManagement") },
  // Vehicle finance: an asset-backed book whose vocabulary ("auto finance")
  // and reporting needs — vehicle register, repossession kept out of
  // collections, Recovery P&L — don't fit the generic collection pages.
  // Two pages, deliberately split so they don't compete for one query:
  // /vehicle-finance-software is the head-term pillar (how the company runs);
  // /auto-finance-tracking-app answers the narrower "best app for auto finance
  // tracking" evaluation query. See the header comment in each file.
  { path: "/vehicle-finance-software", importer: () => import("../pages/solutions/VehicleFinanceSoftware") },
  { path: "/auto-finance-tracking-app", importer: () => import("../pages/solutions/AutoFinanceTrackingApp") },
  // Exact-match pages for the head terms buyers actually search in each market.
  // The Indonesian and Spanish pages are written in-language: an English page
  // does not rank for an Indonesian or Spanish query. See PAGE_LANG in
  // scripts/prerender.mjs, which sets <html lang> for them.
  { path: "/sacco-management-system", importer: () => import("../pages/solutions/SaccoManagementSystem") },
  { path: "/aplikasi-koperasi-simpan-pinjam", importer: () => import("../pages/solutions/AplikasiKoperasiSimpanPinjam") },
  { path: "/software-de-cobranza", importer: () => import("../pages/solutions/SoftwareDeCobranza") },
  { path: "/debt-collection-software-south-africa", importer: () => import("../pages/solutions/DebtCollectionSoftwareSouthAfrica") },
  // West Africa's daily-contribution vocabulary. "Susu" (Ghana) and
  // "ajo/esusu/adashe" (Nigeria) name the same operation, so they get separate
  // exact-match pages rather than one page hedging between two search terms.
  { path: "/susu-collection-app", importer: () => import("../pages/solutions/SusuCollectionApp") },
  { path: "/ajo-esusu-collection-software", importer: () => import("../pages/solutions/AjoEsusuSoftware") },
  { path: "/logiciel-gestion-microfinance", importer: () => import("../pages/solutions/LogicielGestionMicrofinance") },
  // Country pages. India isn't listed here — the whole site is the India
  // pitch, and /nbfc-loan-management is its entry in the country hub.
  { path: "/solutions", importer: () => import("../pages/Solutions") },
  { path: "/countries", importer: () => import("../pages/Countries") },
  { path: "/loan-management-software-philippines", importer: () => import("../pages/countries/Philippines") },
  { path: "/loan-management-software-nigeria", importer: () => import("../pages/countries/Nigeria") },
  { path: "/loan-management-software-kenya", importer: () => import("../pages/countries/Kenya") },
  { path: "/loan-management-software-sri-lanka", importer: () => import("../pages/countries/SriLanka") },
  { path: "/loan-management-software-indonesia", importer: () => import("../pages/countries/Indonesia") },
  { path: "/loan-management-software-south-africa", importer: () => import("../pages/countries/SouthAfrica") },
  { path: "/loan-management-software-colombia", importer: () => import("../pages/countries/Colombia") },
  // Cambodia, Ghana, Zimbabwe and Côte d'Ivoire have market pages but no company
  // setup yet — see status: "preview" in src/lib/countries.ts.
  { path: "/loan-management-software-cambodia", importer: () => import("../pages/countries/Cambodia") },
  { path: "/loan-management-software-ghana", importer: () => import("../pages/countries/Ghana") },
  { path: "/loan-management-software-zimbabwe", importer: () => import("../pages/countries/Zimbabwe") },
  { path: "/loan-management-software-cote-divoire", importer: () => import("../pages/countries/CoteDIvoire") },
  // Blog: /blog index + one route per markdown post (see blogRoutes above).
  ...blogRoutes,
  // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
  { path: "*", importer: () => import("../pages/NotFound") },
];
