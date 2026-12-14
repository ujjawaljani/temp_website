import SectionTitle from '../components/SectionTitle.jsx';

const steps = [
  ['Understand', 'Identify business objectives, challenges and operational requirements.'],
  ['Design', 'Develop a tailored solution aligned with the client’s business needs and ecosystem.'],
  ['Integrate', 'Configure, connect, test and deploy the solution with a structured implementation approach.'],
  ['Evolve', 'Support ongoing operations and adapt the solution to changing business needs.'],
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <img src="/images/hero-about.png" alt="" />
        <div className="page-hero__text">
          <h1>Beyond Payments. Built Around Your Business</h1>
          <p>Secure, Scalable and tailored technology solutions that simplify payments, connect ecosystem and empower business to grow.</p>
        </div>
      </section>

      <section className="about-intro">
        <h2>We Connect. We Customise. We Empower</h2>
        <p>
          1Pay is an RBI-authorised Payment Aggregator and a technology-driven solutions provider, enabling banks, financial institutions, government bodies and businesses with secure, scalable and customised digital payment infrastructure. We combine deep integration expertise, flexible technology and industry-specific capabilities to build solutions that go beyond transactions—simplifying operations, enhancing experiences and supporting business growth.
        </p>
      </section>

      <SectionTitle font="roboto" className="about-steps-title">From Vision To Execution</SectionTitle>
      <section className="steps">
        <div className="steps__line" />
        {steps.map(([title, text], i) => (
          <div className="step" key={title}>
            <span className="step__num">{i + 1}</span>
            <h6>{title}</h6>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
