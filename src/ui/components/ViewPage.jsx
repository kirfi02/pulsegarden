export default function ViewPage({ section, eyebrow, title, description, onHome, children }) {
  return <section className={'section-view section-' + section.toLowerCase()} aria-labelledby="section-title">
    <button className="back-home" onClick={onHome}><span aria-hidden="true">←</span> Back to Home</button>
    <div className="section-kicker"><span/>{eyebrow}</div>
    <h1 id="section-title">{title}</h1>
    <p className="section-intro">{description}</p>
    {children}
  </section>
}
