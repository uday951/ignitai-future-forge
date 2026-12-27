"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";
import { DocPage, Label, Loading, OrgHeader, PrintBar, Signature } from "@/components/DocLayout";
import { Mark } from "@/components/Mark";
import { supabase } from "@/lib/supabase";
import { amountInWords, fmtDate, num2, today } from "@/lib/format";
import { stateName } from "@/lib/gst";
import { LETTERS, type LetterKind as Kind } from "@/lib/letters";


const ref = (kind: string, id: string) => `IGV/${kind.slice(0, 3).toUpperCase()}/${today().slice(0, 4)}/${id.slice(0, 4).toUpperCase()}`;

function Letter({ org, refNo, to, subject, children }: { org: any; refNo: string; to?: ReactNode; subject: string; children: ReactNode }) {
  return (
    <DocPage org={org}>
      <OrgHeader org={org} />
      <div className="mt-[10mm] flex justify-between text-[9.5pt]">
        <p className="text-[#5E6679]">Ref: {refNo}</p>
        <p>{fmtDate(today())}</p>
      </div>
      {to && <div className="mt-[6mm] text-[10pt]">{to}</div>}
      <p className="mt-[7mm] text-[12pt] font-semibold text-[#10204A]">{subject}</p>
      <div className="letter-body mt-[5mm] space-y-[3.5mm] text-[10pt] leading-[1.6]" contentEditable suppressContentEditableWarning>
        {children}
      </div>
      <div className="flex-1" />
      <div className="mt-[10mm]"><Signature org={org} /></div>
    </DocPage>
  );
}

function Clauses({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className="space-y-[2.5mm]">
      {items.map(([h, b], i) => (
        <li key={h} className="flex gap-[3mm]">
          <span className="w-[6mm] shrink-0 font-semibold text-[#D2400E]">{i + 1}.</span>
          <div><b className="text-[#10204A]">{h}.</b> {b}</div>
        </li>
      ))}
    </ol>
  );
}

function SignBoth({ org, other, otherTitle }: { org: any; other: string; otherTitle: string }) {
  return (
    <div className="mt-[8mm] grid grid-cols-2 gap-[10mm] text-[9pt]" contentEditable={false}>
      <div><p className="text-[#5E6679]">For {org.legal_name}</p><div className="h-[14mm]" /><p className="border-t border-[#C8CDD8] pt-1 font-semibold">{org.signatory_name}</p><p className="text-[#5E6679]">{org.signatory_title}</p></div>
      <div><p className="text-[#5E6679]">{otherTitle}</p><div className="h-[14mm]" /><p className="border-t border-[#C8CDD8] pt-1 font-semibold">{other}</p><p className="text-[#5E6679]">Signature & date</p></div>
    </div>
  );
}

function Certificate({ org, p }: { org: any; p: any }) {
  return (
    <article className="doc-page items-center justify-center !p-0" style={{ minHeight: "210mm", width: "297mm" }}>
      <style>{`@media print { @page { size: A4 landscape; margin: 0 } .doc-page { width: 297mm !important; min-height: 210mm !important; } }`}</style>
      <div className="absolute inset-[8mm] rounded-[4mm] border-[1.5mm] border-[#10204A]" />
      <div className="absolute inset-[11mm] rounded-[3mm] border border-[#F2541B]" />
      <div className="relative flex h-[210mm] w-full flex-col items-center justify-center px-[30mm] text-center" contentEditable suppressContentEditableWarning>
        <Mark className="h-[16mm] w-[16mm]" />
        <p className="mt-[3mm] text-[10pt] font-semibold uppercase tracking-[0.3em] text-[#5E6679]">{org.legal_name}</p>
        <p className="mt-[10mm] text-[30pt] font-semibold leading-none text-[#10204A]">Certificate of Internship</p>
        <p className="mt-[8mm] text-[11pt] text-[#5E6679]">This is to certify that</p>
        <p className="mt-[3mm] border-b-2 border-[#F2541B] px-[10mm] pb-[2mm] text-[24pt] font-semibold text-[#10204A]">{p.full_name}</p>
        <p className="mt-[6mm] max-w-[200mm] text-[11.5pt] leading-relaxed">
          {p.college ? <>of {p.college} </> : null}has successfully completed an internship as <b>{p.designation || "Intern"}</b>
          {p.department ? <> in the {p.department} team</> : null} at {org.brand_name} from <b>{fmtDate(p.start_date)}</b> to <b>{fmtDate(p.end_date || today())}</b>.
          During this period we found them sincere, quick to learn and a valued part of the team. We wish them every success.
        </p>
        <div className="mt-[14mm] flex w-full max-w-[220mm] items-end justify-between text-[9pt]" contentEditable={false}>
          <div className="text-left"><p className="text-[#5E6679]">Issued on</p><p className="font-semibold">{fmtDate(today())}</p><p className="mt-1 text-[#5E6679]">Certificate ID {ref("cert", p.id)}</p></div>
          <div className="w-[60mm] text-left"><div className="h-[12mm]" /><p className="border-t border-[#C8CDD8] pt-1 font-semibold">{org.signatory_name}</p><p className="text-[#5E6679]">{org.signatory_title}, {org.brand_name}</p></div>
        </div>
      </div>
    </article>
  );
}

function Inner() {
  const params = useSearchParams();
  const kind = params.get("kind") as Kind;
  const personId = params.get("person");
  const projectId = params.get("project");
  const { org } = useAuth();
  const [p, setP] = useState<any>(null);
  const [proj, setProj] = useState<any>(null);

  useEffect(() => {
    if (personId) supabase.from("people").select("*").eq("id", personId).single().then(({ data }) => setP(data));
    if (projectId) supabase.from("projects").select("*, client:clients(*)").eq("id", projectId).single().then(({ data }) => setProj(data));
  }, [personId, projectId]);

  if (!LETTERS[kind]) return <p className="p-8">Unknown letter type.</p>;
  if ((personId && !p) || (projectId && !proj)) return <Loading />;

  const title = LETTERS[kind].title;
  const first = p?.full_name?.split(" ")[0];
  const pay = Number(p?.monthly_pay ?? 0);
  const toPerson = p && (
    <>
      <p className="font-semibold">{p.full_name}</p>
      {p.address && <p className="whitespace-pre-line text-[#5E6679]">{p.address}</p>}
      {p.email && <p className="text-[#5E6679]">{p.email}</p>}
    </>
  );
  const c = proj?.client;
  const clientName = c ? c.company || c.name : "the Client";
  const toClient = c && (
    <>
      <p className="font-semibold">{clientName}</p>
      {c.company && <p>Attn: {c.name}</p>}
      {c.address && <p className="whitespace-pre-line text-[#5E6679]">{c.address}</p>}
    </>
  );

  let body: ReactNode;
  switch (kind) {
    case "offer":
      body = (
        <Letter org={org} refNo={ref(kind, p.id)} to={toPerson} subject={`Offer of employment: ${p.designation || "Team member"}`}>
          <p>Dear {first},</p>
          <p>We are pleased to offer you the position of <b>{p.designation || "Team member"}</b>{p.department ? <> in our {p.department} team</> : null} at {org.legal_name}, on the following terms.</p>
          <Clauses items={[
            ["Start date", <>Your employment begins on <b>{fmtDate(p.start_date)}</b>. You will report to {p.mentor || org.signatory_name}.</>],
            ["Compensation", <>Your gross salary will be <b>₹{num2(pay)} per month</b> ({amountInWords(pay)}), paid by the 7th of the following month, subject to applicable tax deductions.</>],
            ["Probation", "The first three months are a probation period. During probation either side may end employment with 15 days' written notice; after confirmation, the notice period is 30 days."],
            ["Working hours and place", "We work remotely, Monday to Saturday, with core hours of 10:00 AM to 6:00 PM IST, and meet in person in Hyderabad when needed."],
            ["Leave", "You are entitled to 12 days of paid casual and sick leave per year, credited monthly, plus company holidays announced at the start of the year."],
            ["Confidentiality and IP", "You will sign our confidentiality agreement. All work you create for the company or its clients during employment belongs to the company."],
            ["Conduct", "You agree to follow company policies as updated from time to time and to avoid any conflict of interest, including working for a competing client without written approval."],
          ]} />
          <p>Please sign and return a copy of this letter by {fmtDate(today())} to confirm your acceptance. We look forward to building great things together.</p>
          <SignBoth org={org} other={p.full_name} otherTitle="Accepted by" />
        </Letter>
      );
      break;
    case "internship_offer":
      body = (
        <Letter org={org} refNo={ref(kind, p.id)} to={toPerson} subject={`Internship offer: ${p.designation || "Intern"}`}>
          <p>Dear {first},</p>
          <p>We are happy to offer you an internship as <b>{p.designation || "Intern"}</b> at {org.brand_name}{p.college ? <>, alongside your studies at {p.college}</> : null}.</p>
          <Clauses items={[
            ["Duration", <>From <b>{fmtDate(p.start_date)}</b> to <b>{fmtDate(p.end_date)}</b>. The internship may be extended or ended early by mutual agreement or with 7 days' notice.</>],
            ["Stipend", pay > 0 ? <>A stipend of <b>₹{num2(pay)} per month</b>, paid by the 7th of the following month, linked to attendance and work submitted.</> : "This is an unpaid internship focused on learning and real project experience."],
            ["Mentor and work", <>You will work with {p.mentor || "our team"} on live projects. You will submit a daily work log in the Ignivance dashboard and attend weekly reviews.</>],
            ["Hours", "Remote, Monday to Saturday, around 6 hours a day, scheduled around your classes."],
            ["Confidentiality and IP", "You will sign our confidentiality agreement. Work produced during the internship belongs to the company and its clients; you may describe it in your portfolio without client data, with our approval."],
            ["Certificate", "On successful completion you will receive an internship certificate and, where earned, a letter of recommendation."],
          ]} />
          <p>Please sign and return a copy to confirm. Welcome to Ignivance!</p>
          <SignBoth org={org} other={p.full_name} otherTitle="Accepted by" />
        </Letter>
      );
      break;
    case "internship_certificate":
      return (<><PrintBar title={`Certificate ${p.full_name}`} /><Certificate org={org} p={p} /></>);
    case "experience":
      body = (
        <Letter org={org} refNo={ref(kind, p.id)} subject="To whom it may concern">
          <p>This is to certify that <b>{p.full_name}</b> worked with {org.legal_name} as <b>{p.designation || "Team member"}</b> from <b>{fmtDate(p.start_date)}</b> to <b>{fmtDate(p.end_date || today())}</b>.</p>
          <p>During this time {first} worked on client websites and software projects{p.department ? <> in our {p.department} team</> : null}. We found {first} dependable, skilled and a good team player, and their conduct was excellent throughout.</p>
          <p>We wish {first} the very best in their career.</p>
        </Letter>
      );
      break;
    case "relieving":
      body = (
        <Letter org={org} refNo={ref(kind, p.id)} to={toPerson} subject="Relieving letter">
          <p>Dear {first},</p>
          <p>This is to confirm that your resignation from the position of <b>{p.designation || "Team member"}</b> has been accepted and you are relieved from your duties at {org.legal_name} with effect from the close of business on <b>{fmtDate(p.end_date || today())}</b>.</p>
          <p>Your full and final settlement has been completed and you have handed over all company property, access and documents. Your confidentiality obligations continue after this date.</p>
          <p>We thank you for your contribution and wish you success ahead.</p>
        </Letter>
      );
      break;
    case "nda_person":
      body = (
        <Letter org={org} refNo={ref(kind, p.id)} subject="Confidentiality and intellectual property agreement">
          <p>This agreement is made on {fmtDate(today())} between <b>{org.legal_name}</b> (“the Company”) and <b>{p.full_name}</b> (“you”), who is joining as {p.designation || (p.kind === "intern" ? "an intern" : "an employee")}.</p>
          <Clauses items={[
            ["Confidential information", "Includes client details, source code, designs, credentials, pricing, business plans and anything marked or reasonably understood as confidential, whether shared before or after this date."],
            ["Your obligations", "You will use confidential information only for company work, keep it secure, never share it outside the company, and never copy client code or data to personal accounts or devices."],
            ["Access and credentials", "Passwords, API keys and hosting access are personal to you and must not be shared. You will return or delete all company material when your engagement ends."],
            ["Intellectual property", "Everything you create for the Company or its clients during your engagement, including code, designs and documents, belongs to the Company from creation. You will sign any document needed to confirm this."],
            ["Portfolio use", "You may show your work in a portfolio only after written approval, without confidential information or client data."],
            ["Duration", "These obligations continue for three years after your engagement ends, and indefinitely for credentials and client personal data."],
            ["Governing law", "This agreement is governed by the laws of India, with courts at Hyderabad, Telangana having jurisdiction."],
          ]} />
          <SignBoth org={org} other={p.full_name} otherTitle="Agreed by" />
        </Letter>
      );
      break;
    case "service_agreement":
      body = (
        <Letter org={org} refNo={ref(kind, proj.id)} to={toClient} subject={`Service agreement: ${proj.name}`}>
          <p>This agreement is made on {fmtDate(today())} between <b>{org.legal_name}</b>, {org.address} (“Ignivance”) and <b>{clientName}</b>{c?.address ? <>, {c.address.replace(/\n/g, ", ")}</> : null}{c?.gstin ? <> (GSTIN {c.gstin})</> : null} (“the Client”).</p>
          <Clauses items={[
            ["Services", <>Ignivance will deliver the project “{proj.name}” as described in the scope of work{proj.description ? <>: {proj.description}</> : " attached to this agreement"}.</>],
            ["Timeline", <>Work starts on {fmtDate(proj.start_date || today())}{proj.due_date ? <> with a target completion of {fmtDate(proj.due_date)}</> : null}. Dates depend on the Client providing content, feedback and approvals on time.</>],
            ["Fees and payment", <>The fee is {proj.budget ? <><b>₹{num2(proj.budget)}</b> plus applicable GST</> : "as per the accepted quotation"}, payable 50% in advance and 50% before launch, unless the quotation says otherwise. Invoices are due within {org.payment_terms_days} days.</>],
            ["Revisions and changes", "The scope includes two rounds of revisions per deliverable. Work outside the agreed scope is quoted separately and starts only after written approval."],
            ["Client responsibilities", "The Client provides content, brand assets, access and timely feedback, and confirms it has the rights to all material it supplies."],
            ["Ownership", "On full payment, the Client owns the final deliverables, source code and assets made for this project. Ignivance keeps its pre-existing tools and libraries, licensed to the Client for use in the project, and may show the work in its portfolio unless the Client objects in writing."],
            ["Third-party costs", "Domains, hosting, paid plugins, APIs and similar costs are billed at actuals or paid by the Client directly."],
            ["Warranty and support", "Ignivance fixes defects reported within 30 days of launch at no charge. Ongoing maintenance is available under a separate plan."],
            ["Confidentiality", "Both parties keep each other's confidential information private during and for two years after this agreement."],
            ["Liability", "Ignivance's total liability under this agreement is limited to the fees paid for the project. Neither party is liable for indirect or consequential losses."],
            ["Termination", "Either party may end this agreement with 15 days' written notice. The Client pays for work completed up to the termination date."],
            ["Governing law", "This agreement is governed by the laws of India, with courts at Hyderabad, Telangana having jurisdiction."],
          ]} />
          <SignBoth org={org} other={clientName} otherTitle="For the Client" />
        </Letter>
      );
      break;
    case "work_order":
      body = (
        <Letter org={org} refNo={ref(kind, proj.id)} to={toClient} subject={`Work order: ${proj.name}`}>
          <div className="grid grid-cols-3 gap-[5mm] rounded-[3mm] bg-[#F7F6F2] p-[5mm] text-[9pt]" contentEditable={false}>
            <div><Label>Client</Label><p className="font-semibold">{clientName}</p>{c?.state_code && <p className="text-[#5E6679]">{stateName(c.state_code)}</p>}</div>
            <div><Label>Timeline</Label><p>{fmtDate(proj.start_date)} → {fmtDate(proj.due_date)}</p></div>
            <div><Label>Value</Label><p className="font-semibold">{proj.budget ? `₹${num2(proj.budget)} + GST` : "As per quotation"}</p></div>
          </div>
          <div><Label>Scope of work</Label><p className="whitespace-pre-line">{proj.description || "Describe the deliverables here, one per line."}</p></div>
          <div><Label>Deliverables & milestones</Label>
            <ol className="list-decimal space-y-1 pl-[5mm]">
              <li>Discovery, sitemap and wireframes: client sign-off.</li>
              <li>Visual design of key pages: client sign-off.</li>
              <li>Development, content entry and testing on a staging link.</li>
              <li>Launch, handover of access and a short training call.</li>
            </ol>
          </div>
          <div><Label>Not included</Label><p>Content writing, photography, paid assets and third-party fees, unless listed above.</p></div>
          <div><Label>Payment</Label><p>50% advance to start, 50% before launch. All amounts exclusive of GST.</p></div>
          <SignBoth org={org} other={clientName} otherTitle="Approved by the Client" />
        </Letter>
      );
      break;
    case "nda_client":
      body = (
        <Letter org={org} refNo={ref(kind, proj.id)} subject="Mutual non-disclosure agreement">
          <p>This agreement is made on {fmtDate(today())} between <b>{org.legal_name}</b> and <b>{clientName}</b> (each a “Party”) in connection with “{proj.name}”.</p>
          <Clauses items={[
            ["Purpose", "The Parties will share information to evaluate and carry out the project (“the Purpose”)."],
            ["Confidential information", "Any business, technical, financial or customer information shared by one Party with the other, in any form, that is marked confidential or would reasonably be understood to be confidential."],
            ["Obligations", "Each Party will use the other's confidential information only for the Purpose, protect it with at least reasonable care, and share it only with team members who need it and are bound by similar duties."],
            ["Exclusions", "Information that is public, already known to the receiving Party, independently developed, or lawfully received from a third party is not confidential. Disclosure required by law is allowed with prompt notice."],
            ["Return of material", "On request or at the end of the project, each Party will return or delete the other's confidential information."],
            ["Duration", "Obligations last for two years from the date of disclosure."],
            ["Governing law", "This agreement is governed by the laws of India, with courts at Hyderabad, Telangana having jurisdiction."],
          ]} />
          <SignBoth org={org} other={clientName} otherTitle="For the Client" />
        </Letter>
      );
      break;
  }

  return (
    <>
      <PrintBar title={`${title} ${p?.full_name ?? proj?.name ?? ""}`} />
      <p className="no-print mx-auto mt-4 max-w-[210mm] px-4 text-center text-xs text-muted">Click into the letter to edit any wording before printing. Edits are not saved.</p>
      {body}
    </>
  );
}

export default function LetterPage() {
  return <Suspense><Inner /></Suspense>;
}
