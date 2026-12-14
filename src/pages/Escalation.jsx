import { EXTERNAL } from '../links.js';

const levels = [
  {
    level: 'L1',
    title: 'Customer Care',
    email: 'customercare.pg@1pay.in',
    phone: '9769039989',
    tracking: EXTERNAL.support,
    body: [
      'The Merchant/Customer may contact the 1Pay Support Team between 10:00 AM to 6:30 PM, from Monday to Saturday, (excluding 2nd and 4th Saturday and Sunday’s week-off).',
      '1Pay support team shall attempt to respond to the query or complaint(s) in 1 to 3 working days from the date on which the query or complaint(s) was received, with resolution / interim update on the query (if it’s taking longer to resolve) with an expected resolution time.',
      'The Merchant/Customer may request an update on the query or complaint(s) in case the grievance requires more than the specified time. The Merchant/Customer shall be kept updated on the status of their complaint(s).',
      'If the Merchant/Customer is not satisfied with the response provided, or the complaint(s) remains unresolved, the Merchant/Customer may escalate the matter to the next level.',
    ],
  },
  {
    level: 'L2',
    title: 'Merchant Support',
    email: 'merchantsupport.pg@1pay.in',
    phone: '9136130582',
    body: [
      'The team shall attempt to respond within 8 to 10 business days from the date on which the matter was escalated.',
      'The Merchant/Customer may request an update on the complaint(s) in case additional time is required for resolution. The Merchant/Customer shall be kept updated on the status of their complaint(s).',
      'If the Merchant/Customer is not satisfied with the response provided at Level 2, or the complaint(s) remains unresolved, the matter may be escalated to Level 3.',
    ],
  },
  {
    level: 'L3',
    title: 'Escalation',
    email: 'nodalofficer@1pay.in',
    phone: '9987845836',
    body: [
      'Once a case escalates to the Nodal Officer, they generally resolve or give a final decision within 10 to 15 business days from the date on which the matter was escalated.',
      'Any complaints or concerns with regards to content of this Website or comment or breach of these Terms of Use or any intellectual property of any User, instances of customer grievances, regulatory queries and clarifications shall be communicated to the Grievance cum Nodal Officer.',
    ],
  },
];

export default function Escalation() {
  return (
    <>
      <section className="page-hero page-hero--esc">
        <img src="/images/hero-about.png" alt="" />
        <div className="page-hero__text page-hero__text--wide">
          <h1>Escalation Matrix</h1>
          <p>1Pay aims to ensure quick and effective handling of customer grievance, as well as prompt corrective &amp; preventive action (including correction of the process, wherever required) in order to avoid recurrence.</p>
          <p>Customers / Merchants can reach us via Phone / Email. For faster resolution of queries/complaints - Merchants / customer are requested to provide correct details of transactions / payment reference which will help 1Pay to investigate and resolve the issue at the earliest.</p>
        </div>
      </section>
      <section className="container esc">
        {levels.map(l => (
          <article className="esc__card" key={l.level}>
            <div className="esc__head">
              <span className="esc__badge">{l.level}</span>
              <span className="esc__badge"><img src="/icons/pa-customised.svg" alt="" width="24" height="24" /></span>
            </div>
            <h6>{l.title}</h6>
            <p>Email ID: <strong>{l.email}</strong></p>
            <p>Contact Number: <strong>{l.phone}</strong></p>
            {l.tracking && (
              <p>Support tracking: <strong><a href={l.tracking} target="_blank" rel="noopener noreferrer">{l.tracking}</a></strong></p>
            )}
            {l.body.map((t, i) => <p className="esc__body" key={i}>{t}</p>)}
          </article>
        ))}
      </section>
    </>
  );
}
