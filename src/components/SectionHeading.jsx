export default function SectionHeading({ eyebrow, title, accent, text }) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title} <span>{accent}</span></h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}
