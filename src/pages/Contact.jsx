import SectionTitle from '../components/SectionTitle.jsx';

function ContactCard({ icon, size, children, note, phone }) {
  return (
    <div className={`ccard ${phone ? 'ccard--phone' : ''}`}>
      <span className="ccard__icon"><img src={icon} alt="" width={size} height={size} /></span>
      <h6>{children}</h6>
      <p>{note}</p>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section className="contact-hero">
        <img src="/images/hero-contact.png" alt="Mumbai skyline at dusk" />
      </section>
      <div className="contact">
        <SectionTitle className="contact__title">For Merchants</SectionTitle>
        <div className="container contact__row">
          <ContactCard icon="/icons/mail.svg" size={64} note="to raise their queries">merchantsupport.pg@1pay.in</ContactCard>
          <ContactCard icon="/icons/phone.svg" size={49} note="speak to our Support Team" phone>+91-7304169052</ContactCard>
        </div>
        <SectionTitle className="contact__title">For Customers</SectionTitle>
        <div className="container contact__row">
          <ContactCard icon="/icons/mail.svg" size={64} note="to raise their queries">customercare.pg@1pay.in</ContactCard>
          <ContactCard icon="/icons/phone.svg" size={49} note="speak to our Support Team" phone>+91-7304231032</ContactCard>
        </div>
        <SectionTitle className="contact__title">Registered Address</SectionTitle>
        <div className="container">
          <div className="ccard ccard--address">
            <span className="ccard__icon"><img src="/icons/pin.svg" alt="" width="48" height="49" /></span>
            <p>C – 308, Kanakia Zillion, LBS Marg, CST Road Junction, BKC Annex, Kurla West, Mumbai, Maharashtra - 400070</p>
            <p>CIN: U74999MH2019PTC320148</p>
          </div>
        </div>
      </div>
    </>
  );
}
