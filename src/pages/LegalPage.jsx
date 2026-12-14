// Shared layout for the long-form policy pages (rich text under a centred title).
export default function LegalPage({ title, html, images = [], tight = false }) {
  return (
    <section className={`legal${tight ? ' legal--tight' : ''}${images.length ? ' legal--annex' : ''}`}>
      <div className="container">
        <h1>{title}</h1>
        <div className="legal__body" dangerouslySetInnerHTML={{ __html: html }} />
        {images.length > 0 && (
          <div className="legal__annex">
            {images.map(src => <img key={src} src={src} alt="KYC documentation checklist" width="540" />)}
          </div>
        )}
      </div>
    </section>
  );
}
