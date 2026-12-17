import { Link } from "react-router-dom";
import {
  Settings2,
  Gift,
  CalendarDays,
  Users,
  Wallet,
  Languages,
} from "lucide-react";
import KeywordLanding, {
  type KeywordLandingConfig,
} from "@/components/KeywordLanding";

const config: KeywordLandingConfig = {
  seo: {
    title: "Diwali Chit App - Festival Savings Scheme Software | Vasool",
    description:
      "Diwali chit app for shops and finance companies. Run தீபாவளி சீட்டு and festival savings schemes your way: daily or monthly, bonus or gift, set up for you.",
    keywords:
      "diwali chit, diwali chit app, diwali chit scheme, diwali chit software, deepavali chit, deepavali seettu, தீபாவளி சீட்டு, தீபாவளி சீட்டு ஆப், diwali fund scheme, festival savings scheme, festival chit app, savings chit app, savings chit software, दिवाली चिट, दिवाली फंड, దీపావళి చిట్టీ, ದೀಪಾವಳಿ ಚೀಟಿ, ദീപാവലി ചിട്ടി, pongal chit, diwali savings scheme app",
    canonical: "/diwali-chit-app",
  },
  breadcrumbName: "Diwali Chit App",
  badge: "தீபாவளி சீட்டு — Diwali Chit App",
  h1: (
    <>
      The Diwali chit app{" "}
      <span className="text-gradient">set up around your scheme</span>
    </>
  ),
  intro:
    "Daily, weekly or monthly savings. A bonus, a gold coin or a saree at Diwali. No two shops run a Diwali chit the same way — so Vasool is configured for yours: your name for it, your rules, your payout, in your staff's language.",
  features: [
    {
      icon: Settings2,
      title: "Your scheme, your rules",
      desc: "Set the instalment, the number of instalments and the frequency — daily, weekly, monthly, every two months or quarterly. Fixed amounts, or let each customer choose their own.",
    },
    {
      icon: Gift,
      title: "Bonus, cash or gift payout",
      desc: "Pay out bonus instalments (even 1.5 months), a fixed maturity amount, or goods described in your own words — gold coin, saree, sweet box or a mix.",
    },
    {
      icon: Languages,
      title: "Called Diwali Chit — தீபாவளி சீட்டு",
      desc: "Menus, screens and reports carry the name your customers use, in Tamil, Telugu, Kannada, Malayalam, Hindi or English — whichever each staff member works in.",
    },
    {
      icon: Users,
      title: "Every customer, every slot",
      desc: "Each customer gets their own record and schedule. One customer can hold several slots, each tracked and paid separately.",
    },
    {
      icon: CalendarDays,
      title: "Any amount, any day",
      desc: "On daily and weekly schemes, record whatever the customer brings, whenever they bring it. The app works out who is ahead and who is behind, and the dues sit in Today's Collections with your loans.",
    },
    {
      icon: Wallet,
      title: "Withdrawals and advances, handled honestly",
      desc: "When a customer needs money mid-year, record a withdrawal or an advance against their savings. Paid In, Withdrawn and Customer Savings stay clear until Diwali.",
    },
  ],
  featuresHeading: "Everything a Diwali chit needs — the way you run it",
  featuresSub:
    "Not a generic savings app. Each feature is switched on and shaped for your scheme, and staff only see what you use.",
  steps: [
    {
      title: "Tell us how your scheme works",
      desc: "The amount, the frequency, the bonus or gift, and the exceptions you allow. We set Vasool up to match.",
    },
    {
      title: "Enrol customers",
      desc: "Add each customer with their slots and amount. Your old notebook number can come with them.",
    },
    {
      title: "Collect all year",
      desc: "Agents record payments on the route or at the counter, alongside loans and other chits.",
    },
    {
      title: "Hand over at Diwali",
      desc: "The subscription matures on its own. Hand over the payout, mark it Redeemed with a note of what was given, and print the certificate.",
    },
  ],
  stepsHeading: "How a Diwali chit runs in Vasool",
  prose: [
    {
      heading: "Built for your scheme, not the other way round",
      paragraphs: [
        "Most off-the-shelf apps give every business the same screens and the same rules, and expect you to change your scheme to fit. That's backwards. A Diwali chit is a promise made to your customers, in your words — the app should keep that promise exactly as you made it.",
        "Vasool is configured for each company. Call the product Diwali Chit, Deepavali Chit or Savings Chit. Allow withdrawals or don't. Pay a bonus in months, a fixed sum, or a gift. Switch off whatever you don't use so your staff never see it.",
        <>
          Many of these options exist because a lender asked for them — the
          half-month bonus and mid-year withdrawals both started as one
          owner's request. If your scheme has a rule we don't handle yet, tell
          us. We explain why we work this way in{" "}
          <Link
            to="/blog/no-two-customers-run-the-same-app"
            className="text-secondary hover:underline"
          >
            no two customers run the same app
          </Link>
          .
        </>,
      ],
    },
    {
      heading: "A Diwali chit is a savings scheme, not an auction chit",
      paragraphs: [
        "There's no group, no draw and no winner. Each customer saves on their own and collects their savings plus a bonus at the festival. That's why it needs its own records — per customer, per slot — rather than a chit group register.",
        <>
          The same setup runs Pongal funds, Christmas schemes, wedding-season
          savings and school-fee schemes — only the date changes. And if you
          also run auction chits or lend money, they live in the same app: see
          our{" "}
          <Link
            to="/chit-fund-and-lending-app"
            className="text-secondary hover:underline"
          >
            chit fund and lending app
          </Link>
          . For a step-by-step guide, read{" "}
          <Link
            to="/blog/diwali-chit-festival-savings-scheme"
            className="text-secondary hover:underline"
          >
            how to run a Diwali chit without a notebook
          </Link>
          , and see how{" "}
          <Link
            to="/blog/diwali-chit-late-joiners-catch-up"
            className="text-secondary hover:underline"
          >
            late joiners catch up on one shared calendar
          </Link>
          .
        </>,
      ],
    },
  ],
  checklist: {
    heading: "What a Diwali chit app must have",
    sub: "Before you choose software for your festival scheme, check that it can:",
    items: [
      "Be set up around your scheme's rules — not force you into its own",
      "Collect daily, weekly or monthly, in any amount on daily schemes",
      "Pay out a bonus, a fixed amount, or goods you describe",
      "Track several slots for one customer",
      "Run everyone on one calendar, with catch-up for late joiners",
      "Handle withdrawals without rewriting past payments",
      "Show the product under your own name, in your staff's language",
      "Close every subscription with a record of what was handed over",
      "Keep savings separate from loans while collecting both on one route",
    ],
  },
  faqs: [
    {
      q: "What is a Diwali chit app?",
      a: "A Diwali chit app manages a festival savings scheme: customers pay small amounts daily, weekly or monthly through the year and receive their savings plus a bonus or gift at Diwali. Vasool keeps each customer's schedule, payments, withdrawals and final payout, replacing the Diwali chit notebook.",
    },
    {
      q: "Can the app be set up for our own scheme rules?",
      a: "Yes — that's the core of how Vasool works. Instalment amount, frequency, bonus or gift, customer-chosen amounts, multiple slots, withdrawals and advances are all configured for your company, and features you don't use are switched off.",
    },
    {
      q: "Can it show 'Diwali Chit' or 'தீபாவளி சீட்டு' instead of 'Savings Chit'?",
      a: "Yes. With Diwali Chit naming switched on, the menus, screens and reports use Diwali Chit in each staff member's language — Tamil, Telugu, Kannada, Malayalam, Hindi or English.",
    },
    {
      q: "Can the payout be a gold coin or a saree instead of cash?",
      a: "Yes. Set a fixed maturity amount with a description of the goods, or pay bonus instalments. When you hand it over, mark the subscription Redeemed with a note of exactly what was given.",
    },
    {
      q: "What if a customer takes money out before Diwali?",
      a: "Record it as a withdrawal. Their past payments stay as they were, the app shows Paid In, Withdrawn and Customer Savings, and the customer tops the savings back up before the scheme matures. You can also give an advance against their savings.",
    },
    {
      q: "Can a customer join a Diwali chit late?",
      a: "Yes. A scheme can run on one calendar for every customer — for example Diwali to Diwali. A late joiner's first payment catches up the missed periods, oldest first, with no late fee on them, and everyone still matures together at Diwali.",
    },
    {
      q: "Is it only for Diwali?",
      a: "No. The same scheme works for Pongal, Christmas, weddings, school fees or any festival — only the name and dates change.",
    },
    {
      q: "Are festival savings schemes regulated?",
      a: "Schemes that collect regular deposits from the public are regulated in India. Check with your auditor or legal adviser how your scheme should be structured. Vasool gives you the complete records that conversation needs.",
    },
  ],
  related: [
    { label: "Chit Fund & Lending App", to: "/chit-fund-and-lending-app" },
    { label: "FD & RD Software", to: "/fd-rd-software" },
    { label: "Daily Collection App", to: "/daily-collection-app" },
    { label: "Kandhu Vatti App (Tamil)", to: "/kandhu-vatti-app" },
    { label: "Loan Types", to: "/loan-types" },
    { label: "Pricing", to: "/pricing" },
  ],
  ctaHeading: "Show us your Diwali chit — we'll set Vasool up to match",
  ctaSub:
    "Book a free demo in Tamil or English. Tell us your scheme's rules, and see it running your way.",
};

const DiwaliChitApp = () => <KeywordLanding config={config} />;

export default DiwaliChitApp;
