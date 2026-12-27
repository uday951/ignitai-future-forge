"use client";

import { useEffect, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { Printer, ArrowLeft } from "lucide-react";
import { Mark } from "./Mark";
import { stateName } from "@/lib/gst";

/** Screen-only bar above a printable document. */
export function PrintBar({ title }: { title: string }) {
  useEffect(() => {
    const t = document.title;
    document.title = title;
    return () => { document.title = t; };
  }, [title]);
  return (
    <div className="no-print sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white/90 px-4 py-3 backdrop-blur">
      <button className="btn" onClick={() => (history.length > 1 ? history.back() : window.close())}><ArrowLeft size={16} /> Back</button>
      <p className="truncate text-sm text-muted">{title}</p>
      <button className="btn btn-primary ml-auto" onClick={() => window.print()}><Printer size={16} /> Print / Save as PDF</button>
    </div>
  );
}

/** One A4 sheet with the Ignivance accent strip, header and footer. */
export function DocPage({ org, children, footerNote }: { org: any; children: ReactNode; footerNote?: string }) {
  return (
    <article className="doc-page">
      <div className="flex h-[6px]">
        <div className="flex-1 bg-[#10204A]" />
        <div className="w-24 bg-[#F2541B]" />
      </div>
      <div className="flex flex-1 flex-col px-[16mm] pb-[10mm] pt-[11mm]">{children}</div>
      <footer className="mx-[16mm] mb-[9mm] flex items-center gap-3 border-t border-[#E6E8EE] pt-[3mm] text-[7.5pt] text-[#5E6679]">
        <span>{org.legal_name}</span>
        {org.cin && <span>· CIN {org.cin}</span>}
        <span className="ml-auto">{footerNote ?? "This is a computer-generated document."}</span>
        <span>· {org.website}</span>
      </footer>
    </article>
  );
}

/** Company block: mark, legal name and registration lines. */
export function OrgHeader({ org, right }: { org: any; right?: ReactNode }) {
  return (
    <header className="flex items-start gap-6">
      <div className="flex min-w-0 flex-1 gap-3">
        <Mark className="h-[13mm] w-[13mm] shrink-0" />
        <div className="min-w-0">
          <p className="text-[13pt] font-semibold leading-tight text-[#10204A]">{org.legal_name}</p>
          <p className="mt-1 whitespace-pre-line text-[8pt] leading-snug text-[#5E6679]">{org.address}</p>
          <p className="text-[8pt] leading-snug text-[#5E6679]">
            {[org.phone, org.email, org.website].filter(Boolean).join(" · ")}
          </p>
          <p className="text-[8pt] leading-snug text-[#5E6679]">
            {[org.gst_registered && org.gstin && `GSTIN ${org.gstin}`, org.pan && `PAN ${org.pan}`, org.state_code && `State ${stateName(org.state_code)} (${org.state_code})`].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>
      {right}
    </header>
  );
}

export function DocTitle({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <div className="shrink-0 text-right">
      <p className="text-[18pt] font-semibold uppercase leading-none tracking-[0.06em] text-[#10204A]">{title}</p>
      <table className="ml-auto mt-3 text-[8.5pt]">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <td className="pr-3 text-right text-[#5E6679]">{k}</td>
              <td className="text-right font-medium">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="mb-1 text-[7pt] font-semibold uppercase tracking-[0.12em] text-[#D2400E]">{children}</p>;
}

export function Signature({ org, label = "Authorised signatory" }: { org: any; label?: string }) {
  return (
    <div className="w-[60mm] text-[8.5pt]">
      <p className="text-[#5E6679]">For {org.legal_name}</p>
      <div className="h-[16mm]" />
      <p className="border-t border-[#C8CDD8] pt-1 font-semibold">{org.signatory_name}</p>
      <p className="text-[#5E6679]">{org.signatory_title} · {label}</p>
    </div>
  );
}

/** UPI scan-to-pay QR (upi://pay link). */
export function UpiQr({ upi, name, amount, note }: { upi: string; name: string; amount?: number; note?: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    const p = new URLSearchParams({ pa: upi, pn: name, cu: "INR" });
    if (amount && amount > 0) p.set("am", amount.toFixed(2));
    if (note) p.set("tn", note);
    QRCode.toDataURL(`upi://pay?${p.toString()}`, { margin: 0, width: 220, color: { dark: "#10204A", light: "#FFFFFF" } }).then(setSrc);
  }, [upi, name, amount, note]);
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="UPI QR code" className="h-[24mm] w-[24mm]" />;
}

export function Loading() {
  return <div className="grid min-h-screen place-items-center text-muted">Preparing document…</div>;
}
