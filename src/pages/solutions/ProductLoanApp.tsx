import { Link } from "react-router-dom";
import {
  Package,
  Tags,
  Wallet,
  CalendarClock,
  Route,
  Mic,
} from "lucide-react";
import KeywordLanding, {
  type KeywordLandingConfig,
} from "@/components/KeywordLanding";

const config: KeywordLandingConfig = {
  seo: {
    title: "Product Loan App - Appliance & Goods Instalment Sales | Vasool",
    description:
      "A product loan app for shops that sell appliances and goods on daily or weekly instalments — product catalogue, MRP, down payment and voice-entry collections.",
    keywords:
      "product loan app, product based loan software, appliance finance app, goods on instalment software, daily instalment sales app, weekly instalment product loan, installment sales management, product loan management software india, vasool product loan",
    canonical: "/product-loan-app",
  },
  breadcrumbName: "Product Loan App",
  badge: "Product-Based Loans",
  h1: (
    <>
      Product loan app for shops that sell{" "}
      <span className="text-gradient">on daily and weekly instalments</span>
    </>
  ),
  intro:
    "You sell the fan, the mixie or the TV today and collect the money over the coming weeks. Vasool keeps the product, the down payment and every instalment in one record — and lets your agent log each collection on the doorstep by voice.",
  features: [
    {
      icon: Package,
      title: "A product catalogue with photos",
      desc: "Add each product with its category and photo, so the agent and the customer are always talking about the same item.",
    },
    {
      icon: Tags,
      title: "MRP and loan amount, side by side",
      desc: "Record the product's MRP and the amount actually financed, so the price of the goods and the size of the loan never get mixed up.",
    },
    {
      icon: Wallet,
      title: "Down payment tracked",
      desc: "Note what the customer paid up front. The balance to collect is clear from day one.",
    },
    {
      icon: CalendarClock,
      title: "Daily or weekly repayment",
      desc: "Choose the rhythm that matches the customer's income. Instalments fall due on the schedule you set and show up on the collection list.",
    },
    {
      icon: Route,
      title: "Linked to customers and routes",
      desc: "Each product sale sits against the customer and their route, so the agent collects it on the same round as everything else.",
    },
    {
      icon: Mic,
      title: "Collect by voice, with proof",
      desc: "The agent says the name and amount, and the entry is recorded — with photo proof, a timestamp and GPS location, even when offline.",
    },
  ],
  featuresHeading: "Everything a goods-on-instalment business keeps in a notebook",
  featuresSub:
    "The item, the price, the down payment and the instalments — in one place instead of four.",
  steps: [
    {
      title: "Add your products",
      desc: "Set up the catalogue once: category, photo, MRP and the amount you finance.",
    },
    {
      title: "Sell and record the down payment",
      desc: "Pick the customer and the product, note the down payment, and choose daily or weekly instalments.",
    },
    {
      title: "Collect on the route",
      desc: "Agents see who is due today and record each instalment by voice, in the customer's language.",
    },
    {
      title: "Watch what is outstanding",
      desc: "See what has been collected and what is overdue for every sale, and follow up the same day.",
    },
  ],
  stepsHeading: "How product loans work in Vasool",
  prose: [
    {
      heading: "A sale on instalments is not a cash loan",
      paragraphs: [
        "When a customer takes a cash loan, the question is how much was lent. When they take a fan on instalments, the questions are different: what was the product, what did it cost, how much did they pay up front, and how much is left to collect. A plain loan register has no place for any of that, so it ends up scribbled in the margin.",
        "Vasool treats a product sale as its own loan type. The product, its price and the down payment are part of the record, and the repayment runs on the same daily or weekly engine as the rest of your book.",
      ],
    },
    {
      heading: "Same collection round, same team",
      paragraphs: [
        <>
          Product loans don't need a separate team or a separate app. They are
          collected on the same route as your{" "}
          <Link
            to="/daily-collection-app"
            className="text-secondary hover:underline"
          >
            daily collections
          </Link>{" "}
          and{" "}
          <Link
            to="/weekly-collection-app"
            className="text-secondary hover:underline"
          >
            weekly collections
          </Link>
          , using the same{" "}
          <Link
            to="/voice-entry-collection-app"
            className="text-secondary hover:underline"
          >
            voice entry
          </Link>{" "}
          workflow.
        </>,
        <>
          If you also run cash loans, chits or rentals, they all live in one
          account — see every{" "}
          <Link to="/loan-types" className="text-secondary hover:underline">
            loan type
          </Link>{" "}
          Vasool handles.
        </>,
      ],
    },
  ],
  checklist: {
    heading: "What a product loan app should give you",
    sub: "If you sell goods on instalments, look for software that offers:",
    items: [
      "A product catalogue with categories and photos",
      "MRP and financed amount recorded separately",
      "Down payment tracking on every sale",
      "Daily and weekly instalment schedules",
      "Collections linked to the customer and route",
      "Fast entry in the field, including by voice",
      "Proof of each collection — photo, time and place",
    ],
  },
  faqs: [
    {
      q: "What is a product loan in Vasool?",
      a: "A product loan is a sale of goods — appliances, electronics or similar items — financed on daily or weekly instalments. Vasool records the product, its MRP, the amount financed and the down payment, then tracks each instalment until the balance is cleared.",
    },
    {
      q: "Can I track the down payment?",
      a: "Yes. The down payment is recorded when the sale is created, so the balance left to collect is clear from the start.",
    },
    {
      q: "Can I add product photos?",
      a: "Yes. Products in the catalogue carry a category and a photo, which you can upload and manage.",
    },
    {
      q: "Are instalments daily or weekly?",
      a: "Product loans support both daily and weekly repayment. Pick whichever suits the customer's income.",
    },
    {
      q: "Can my agents collect product instalments by voice?",
      a: "Yes. Product loans are collected on the same route as your other loans, using the same voice-entry workflow, with photo proof and a timestamp on each collection.",
    },
  ],
  related: [
    { label: "Loan Types", to: "/loan-types" },
    { label: "Daily Collection App", to: "/daily-collection-app" },
    { label: "Weekly Collection App", to: "/weekly-collection-app" },
    { label: "Rental Collection App", to: "/rental-collection-app" },
    { label: "Chit Fund & Lending App", to: "/chit-fund-and-lending-app" },
  ],
  ctaHeading: "Sell on instalments without the notebook",
  ctaSub:
    "Book a free demo and see a product sale, its down payment and every instalment in one record.",
};

const ProductLoanApp = () => <KeywordLanding config={config} />;

export default ProductLoanApp;
