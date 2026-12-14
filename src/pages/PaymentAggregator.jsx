import { ROUTES } from '../links.js';
import Button from '../components/Button.jsx';

const why = [
  ['/icons/pa-customised.svg', 'Customised by Design', 'Tailored payment solutions aligned with specific business models, customer journeys and industry needs.'],
  ['/icons/pa-flexible.svg', 'Flexible Integration', 'Multiple integration options designed to work with diverse merchant and partner ecosystems.'],
  ['/icons/pa-e2e.svg', 'End-to-End Capabilities', 'A broad set of capabilities covering payment acceptance, risk management, reconciliation and settlement.'],
  ['/icons/pa-collab.svg', 'Collaborative Ecosystem', 'Direct and channel partner models to support business expansion and merchant reach.'],
  ['/icons/pa-scalable.svg', 'Scalable Technology', 'Flexible platform capabilities designed to adapt to evolving business and operational needs.'],
  ['/icons/pa-visibility.svg', 'Visibility & Control', 'Real-time insights and controls to monitor transactions, performance, and efficiency.'],
];

const capabilities = [
  ['/images/pa-onboarding.png', 'Merchant Onboarding', 'Seamless onboarding with customizable, white-label experiences.', 176, 181],
  ['/images/pa-recon.png', 'Recon & Settlement', 'Easy reconciliation, tracking, and split settlements across accounts.', 176, 150],
  ['/images/pa-onboarding.png', 'Dispute & Risk Management', 'Fraud monitoring and controls to manage transaction risks.', 176, 181],
  ['/images/pa-modules.png', 'Payment Modules', 'UPI, cards, net banking, wallets, EMI, and offline payments.', 147, 153],
  ['/images/pa-links.png', 'Payment Links', 'Create and share single or bulk payment links.', 147, 139],
];

const industries = [
  ['/icons/ind-bank.svg', 'Banking & Financial Services', 'Digital collections, Loan repayments and customised banking solutions.'],
  ['/icons/ind-gov.svg', 'Government', 'Government revenue collection, GRAS, challan payments and customised payment workflows.'],
  ['/icons/ind-edu.svg', 'Education', 'Student fee collections, customised payment forms and integrated reporting.'],
  ['/icons/ind-health.svg', 'Healthcare & Services', 'Digital payment forms and collection solutions for healthcare and service providers.'],
  ['/icons/ind-subs.svg', 'Subscriptions & Events', 'Payment collection for subscription services, event management and recurring business needs.'],
  ['/icons/ind-enterprise.svg', 'Enterprise Solutions', 'Multi-channel collections, invoice-based payments, payment links, QR based collections and automated reconciliation.'],
];

export default function PaymentAggregator() {
  return (
    <>
      <section className="pa-hero">
        <img src="/images/pa-hero.png" alt="" />
        <div className="container pa-hero__content">
          <span className="pa-hero__label">Payment Aggregator</span>
          <h1>Powering Payments.<br /><em>Enabling Possibilities.</em></h1>
          <p>Seamlessly collect, process and disburse payments at scale. Our RBI-authorized Payment Aggregator solution helps businesses grow with a secure, reliable and future-ready payments infrastructure.</p>
          <Button to={ROUTES.contact}>Contact us</Button>
        </div>
      </section>

      <section className="feature-block">
        <img className="blob blob--1" src="/icons/blob-1.svg" alt="" />
        <img className="blob blob--2" src="/icons/blob-2.svg" alt="" />
        <div className="container feature-block__inner">
          <div className="feature-block__intro">
            <h1 className="h-roboto">Why 1Pay Payment Aggregator?</h1>
            <p>A unified payment infrastructure built to simplify collections, settlements, and merchant operations.</p>
            <img src="/images/pa-why.png" alt="" />
          </div>
          <div className="feature-cards feature-cards--pa">
            {why.map(([icon, title, text]) => (
              <div className="fcard" key={title}>
                <span className="fcard__icon"><img src={icon} alt="" width="24" height="24" /></span>
                <h6>{title}</h6>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container keycap">
        <div className="keycap__left">
          <h1 className="h-roboto"><strong>Key Capabilities</strong></h1>
          <p>Enhance your payment infrastructure with advanced capabilities designed to simplify operations, manage risk, and support evolving business needs.</p>
          <img src="/images/pa-keycap.png" alt="" />
        </div>
        <div className="keycap__right">
          {capabilities.map(([img, title, text, w, h], i) => (
            <div className="keycap__item" key={i}>
              <img src={img} alt="" width={w} height={h} />
              <h5>{title}</h5>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container custom">
        <h1 className="h-roboto">Customized Solutions</h1>
        <h4>Pro Collect – Smart Payment Collection Solution</h4>
        <p>Pro Collect is a customised, link-based payment collection solution that automates bulk collections through SMS and email. It enables secure digital payments through personalised payment links, with features such as bulk uploads, real-time payment tracking, automated notifications, and seamless reconciliation. Designed for scalability, it caters to diverse collection needs across education, healthcare, financial institutions, housing societies and other industries.</p>
      </section>

      <section className="industries">
        <h1 className="h-roboto">Industry-Focused Payment Solutions</h1>
        <p className="industries__sub">Configurable payment capabilities designed to address the distinct operational and collection requirements of different industry segments.</p>
        <div className="industries__grid">
          {industries.map(([icon, title, text]) => (
            <div className="industry" key={title}>
              <img src={icon} alt="" width="24" height="24" />
              <h6>{title}</h6>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
