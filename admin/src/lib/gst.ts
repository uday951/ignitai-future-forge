/** GST maths for quotations and invoices. */

export type LineItem = { description: string; sac: string; qty: number; rate: number };
export type TaxMode = "intra" | "inter" | "export" | "none";

export const TAX_MODES: { value: TaxMode; label: string }[] = [
  { value: "intra", label: "Same state (CGST + SGST)" },
  { value: "inter", label: "Other state (IGST)" },
  { value: "export", label: "Export under LUT (0%)" },
  { value: "none", label: "No GST (not registered)" },
];

/** State codes used on GST documents (place of supply). */
export const STATES: [string, string][] = [
  ["01", "Jammu and Kashmir"], ["02", "Himachal Pradesh"], ["03", "Punjab"], ["04", "Chandigarh"], ["05", "Uttarakhand"],
  ["06", "Haryana"], ["07", "Delhi"], ["08", "Rajasthan"], ["09", "Uttar Pradesh"], ["10", "Bihar"], ["11", "Sikkim"],
  ["12", "Arunachal Pradesh"], ["13", "Nagaland"], ["14", "Manipur"], ["15", "Mizoram"], ["16", "Tripura"],
  ["17", "Meghalaya"], ["18", "Assam"], ["19", "West Bengal"], ["20", "Jharkhand"], ["21", "Odisha"],
  ["22", "Chhattisgarh"], ["23", "Madhya Pradesh"], ["24", "Gujarat"], ["26", "Dadra and Nagar Haveli and Daman and Diu"],
  ["27", "Maharashtra"], ["29", "Karnataka"], ["30", "Goa"], ["31", "Lakshadweep"], ["32", "Kerala"],
  ["33", "Tamil Nadu"], ["34", "Puducherry"], ["35", "Andaman and Nicobar Islands"], ["36", "Telangana"],
  ["37", "Andhra Pradesh"], ["38", "Ladakh"], ["96", "Other Country"],
];

export const stateName = (code?: string | null) => STATES.find(([c]) => c === code)?.[1] ?? "";

const r2 = (n: number) => Math.round(n * 100) / 100;

export function lineAmount(it: LineItem) {
  return r2((Number(it.qty) || 0) * (Number(it.rate) || 0));
}

export function computeTotals(items: LineItem[], discount: number, mode: TaxMode, rate: number) {
  const gross = r2(items.reduce((s, it) => s + lineAmount(it), 0));
  const subtotal = r2(Math.max(0, gross - (Number(discount) || 0)));
  const taxable = mode === "intra" || mode === "inter";
  const tax = taxable ? r2((subtotal * rate) / 100) : 0;
  const cgst = mode === "intra" ? r2(tax / 2) : 0;
  const sgst = mode === "intra" ? r2(tax - cgst) : 0;
  const igst = mode === "inter" ? tax : 0;
  const total = r2(subtotal + cgst + sgst + igst);
  return { gross, subtotal, cgst, sgst, igst, tax: r2(cgst + sgst + igst), total };
}

/** Pick the tax mode from the company and client details. */
export function suggestMode(gstRegistered: boolean, orgState: string | null, client: { country?: string | null; state_code?: string | null }) {
  if (!gstRegistered) return "none" as TaxMode;
  if (client.country && client.country.toLowerCase() !== "india") return "export" as TaxMode;
  if (client.state_code && orgState && client.state_code !== orgState) return "inter" as TaxMode;
  return "intra" as TaxMode;
}
