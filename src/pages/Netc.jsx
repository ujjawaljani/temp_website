import { ROUTES } from '../links.js';
import Button from '../components/Button.jsx';

const core = [
  ['/icons/netc-onboarding.svg', 'Onboarding & Wallet Creation', 'Customer onboarding, KYC and FASTag wallet management'],
  ['/icons/netc-toll.svg', 'Toll Transactions', 'Real-time transaction processing and validation'],
  ['/icons/netc-recharge.svg', 'Recharge', 'Multiple payment channels: UPI, Cards, Net Banking, BBPS'],
  ['/icons/netc-recon.svg', 'Reconciliation', 'Automated reconciliation, settlement and MIS reports'],
  ['/icons/netc-dispute.svg', 'Dispute Management', 'Transaction queries, chargebacks and exception handling'],
  ['/icons/netc-reports.svg', 'Reports & Monitoring', 'Real-time dashboards and operational reports'],
];

export default function Netc() {
  return (
    <>
      <section className="netc-top">
        <div className="container netc-top__inner">
          <div>
            <p className="netc-top__eyebrow">Simplifying Toll Payments with</p>
            <h1>NETC Switch</h1>
            <Button to={ROUTES.contact}>Contact us</Button>
          </div>
          <div className="netc-top__aside">
            <span className="pill">Built for India, Built for Speed</span>
            <p>1Pay&apos;s NETC Switch enables banks and financial institutions to manage FASTag operations through a unified platform, facilitating seamless integration with NPCI&apos;s NETC ecosystem.</p>
          </div>
        </div>
        <img className="netc-top__img" src="/images/netc-hero.svg" alt="FASTag toll plaza" />
      </section>

      <section className="feature-block feature-block--netc">
        <img className="blob blob--1" src="/icons/blob-1.svg" alt="" />
        <img className="blob blob--2" src="/icons/blob-2.svg" alt="" />
        <div className="container feature-block__inner">
          <div className="feature-block__intro">
            <h1 className="h-roboto">Core<br />Capabilities</h1>
            <p>A robust, future-ready platform built to power every aspect of FASTag transaction lifecycle</p>
            <img src="/images/netc-core.png" alt="" />
          </div>
          <div className="feature-cards feature-cards--netc">
            {core.map(([icon, title, text]) => (
              <div className="fcard" key={title}>
                <span className="fcard__icon"><img src={icon} alt="" width="24" height="24" /></span>
                <h6>{title}</h6>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="powering">
        <img src="/images/netc-powering.png" alt="NETC Switch platform illustration" />
        <div className="powering__text">
          <h1 className="h-roboto">Powering Seamless</h1>
          <h2>FASTag Operations</h2>
          <p>Our NETC Switch is an integrated, secure and scalable platform enabling end-to-end FASTag operations under the NETC ecosystem. It supports customer and wallet management, real-time toll transaction processing, multi-channel recharges, reconciliation, settlement and dispute management with seamless NPCI integration.</p>
        </div>
      </section>

      <section className="netc-cta" style={{ backgroundImage: 'url(/images/netc-cta.png)' }}>
        <h1 className="h-roboto">Connect With Our Team</h1>
        <p>Enable streamlined FASTag issuance, seamless payment connectivity and efficient lifecycle management with 1Pay&apos;s NETC Switch.</p>
        <Button to={ROUTES.products} tone="white">Explore Solutions</Button>
      </section>
    </>
  );
}
