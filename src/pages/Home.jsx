import { Link } from 'react-router-dom';
import { ROUTES } from '../links.js';
import SectionTitle from '../components/SectionTitle.jsx';
import Button from '../components/Button.jsx';

const solutions = [
  ['/icons/sol-tailored.svg', 'Tailored Technology', 'Flexible solutions designed around your specific business needs'],
  ['/icons/sol-expertise.svg', 'Deep Industry Expertise', 'Strong understanding of payment ecosystems, technology and operational complexities.'],
  ['/icons/sol-compliance.svg', 'Compliance at the Core', 'Security, regulatory requirements and industry standards integrated into our approach.'],
];

const banks = [
  ['/images/bank-indian.png', 'Indian Bank', 199],
  ['/images/bank-hdfc.png', 'HDFC Bank', 258],
  ['/images/bank-central.png', 'Central Bank of India', 200],
  ['/images/bank-saraswat.png', 'Saraswat Bank', 157],
];

const products = [
  {
    title: 'Payment Aggregator',
    img: '/images/product-pa.png',
    to: ROUTES.paymentAggregator,
    text: 'Secure, scalable platform for unified digital payments across UPI, cards, net banking and wallets, with seamless processing, merchant management, reconciliation, settlements, refunds and real-time monitoring.',
  },
  {
    title: 'NETC Switch',
    img: '/images/product-netc.png',
    to: ROUTES.netc,
    text: 'An end-to-end FASTag solution streamlining toll transactions, wallet management, recharges, reconciliation, settlements and dispute management. With secure NPCI and bank integration, centralized monitoring and reporting, it enables efficient and reliable FASTag operations.',
  },
];

const why = [
  ['/icons/why-tailored.svg', 'Tailored Business Solutions', 'Every business is different. We design adaptable solutions that address specific challenges, streamline workflows and align with your operational needs.'],
  ['/icons/why-support.svg', 'Dedicated Support', 'Get dedicated assistance from our expert team, ensuring timely resolutions, proactive guidance, and seamless payment operations at every step.'],
  ['/icons/why-compliance.svg', 'Compliance by Design', 'We embed regulatory compliance, security standards and industry guidelines into our technology and processes to support secure and reliable operations.'],
  ['/icons/why-domain.svg', 'Deep Domain Expertise', 'Our understanding of complex payment ecosystems and evolving industry requirements enables us to deliver solutions grounded in practical business and technology knowledge.'],
  ['/icons/why-seamless.svg', 'Seamless Integration', 'We enable smooth connectivity across banking, payment networks and enterprise systems for cohesive, efficient and uninterrupted operations.'],
  ['/icons/why-scalable.svg', 'Scalable & Future-Ready', 'Our flexible architecture evolves with your business, supporting growth, operational efficiency and changing market demands.'],
];

export default function Home() {
  return (
    <>
      <section id="hero-section" className="home-hero">
        <img className="home-hero__img" src="/images/hero-home.png" alt="" />
        <div className="container home-hero__content">
          <h1>
            <span>Power of <strong>1</strong></span>
            <span>in Payments</span>
          </h1>
          <p>A unified ecosystem for payments, collections, reconciliation, and logistics-driven financial operations.</p>
          <Button to={ROUTES.products}>Explore Solutions</Button>
        </div>
      </section>

      <section className="solutions">
        <h1 className="h-roboto">Solutions That Fit Your Business</h1>
        <p className="solutions__sub">No two businesses are the same. We build technology around your requirements, processes and goals.</p>
        <div className="container solutions__grid">
          {solutions.map(([icon, title, text]) => (
            <div key={title}>
              <img src={icon} alt="" width="45" height="45" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionTitle className="banks-title">TRUSTED BY BANKS</SectionTitle>
      <div className="marquee" aria-label="Banks that trust 1Pay">
        <div className="marquee__track">
          {[0, 1].map(set => (
            <div className="marquee__set" key={set} aria-hidden={set === 1}>
              {banks.map(([src, alt, w]) => (
                <img key={alt} src={src} alt={set === 0 ? alt : ''} width={w} height="51" />
              ))}
            </div>
          ))}
        </div>
      </div>

      <SectionTitle id="product" className="products-title">OUR PRODUCTS</SectionTitle>
      <section className="products">
        <div className="products__inner">
          {products.map((p, i) => (
            <article key={p.title} className={`product ${i % 2 ? 'product--flip' : ''}`}>
              <img src={p.img} alt={p.title} />
              <div>
                <h1 className="h-roboto">{p.title}</h1>
                <p>{p.text}</p>
                <Link to={p.to}>learn more</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="why">
        <SectionTitle tone="light" className="why__title">WHY CHOOSE US</SectionTitle>
        <div className="container why__grid">
          {why.map(([icon, title, text]) => (
            <div key={title}>
              <img src={icon} alt="" width="45" height="45" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta" style={{ backgroundImage: 'url(/images/cta-bg.png)' }}>
        <h1 className="h-roboto">Your Business. Your Requirements. Our Expertise.</h1>
        <p>From complex payment requirements to evolving business needs, we create technology solutions designed around you.</p>
        <p>Let&apos;s discuss your requirement.</p>
        <Link to={ROUTES.contact} className="cta__btn">Talk to Our Experts</Link>
      </section>
    </>
  );
}
