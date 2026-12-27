"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PrintBar } from "@/components/DocLayout";
import { SalesDoc } from "@/components/SalesDoc";

/** Sample-data preview of the document designs. Only available while developing locally. */
const ORG = {
  brand_name: "Ignivance Technology", legal_name: "Ignivance Technology Private Limited",
  address: "Registered office address, Hyderabad, Telangana 500001", state_code: "36", gst_registered: true,
  gstin: "36ABCDE1234F1Z5", pan: "ABCDE1234F", cin: "U62099TG2024PTC000000", email: "ignivance@zohomail.in",
  phone: "+91 7989442841", website: "ignivance.in", account_name: "Ignivance Technology Pvt Ltd", bank_name: "Sample Bank, Hyderabad",
  account_number: "000000000000", ifsc: "SBIN0000000", upi_id: "ignivance@upi", signatory_name: "Uday Kiran Koshika", signatory_title: "Founder",
  payment_terms_days: 7, lut_number: "",
};
const CLIENT = { name: "Ravi Kumar", company: "Pooja Sounds", address: "Plot 12, Main Road, Kukatpally", city: "Hyderabad", state_code: "36", country: "India", gstin: "36AAAAA0000A1Z5", phone: "+91 90000 00000", email: "ravi@example.com" };
const ITEMS = [
  { description: "Business website: 6 pages, responsive design, contact form and WhatsApp button", sac: "998314", qty: 1, rate: 35000 },
  { description: "On-page SEO setup: titles, schema, sitemap, Search Console", sac: "998314", qty: 1, rate: 8000 },
  { description: "Annual maintenance (monthly)", sac: "998316", qty: 12, rate: 1500 },
];
const BASE = { items: ITEMS, discount: 3000, subtotal: 58000, gst_rate: 18, tax_mode: "intra", total: 68440, issue_date: "2026-12-26", place_of_supply: "36" };

function Inner() {
  const kind = (useSearchParams().get("kind") ?? "invoice") as any;
  if (process.env.NODE_ENV !== "development") return <p className="p-8">Not available.</p>;
  const doc =
    kind === "quote"
      ? { ...BASE, number: "IGV-Q/26-27/0007", valid_until: "2027-01-10", subject: "Website and SEO for Pooja Sounds", tax_total: 10440, status: "sent", terms: "This quotation is valid until the date shown above.\n50% advance to start, 50% before launch.\nHosting, domain and third-party fees are billed at actuals." }
      : { ...BASE, number: "IGV/26-27/0012", due_date: "2027-01-02", cgst: 5220, sgst: 5220, igst: 0, amount_paid: 30000, status: "partial", notes: "Thank you for choosing Ignivance.", terms: "Payment due within 7 days of the invoice date.\nPlease mention the invoice number with your payment." };
  return (
    <>
      <PrintBar title={`Preview ${kind}`} />
      <SalesDoc kind={kind} doc={doc} client={CLIENT} org={ORG} />
    </>
  );
}
export default function Preview() { return <Suspense><Inner /></Suspense>; }
