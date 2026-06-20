// Renders one client's preview: hero, 3-column features, CTA.
// Theme tokens are spread onto the wrapper as inline CSS variables so all
// nested styling (colors, fonts, radius) re-themes per client automatically.
export default function ClientShowcase({ client }) {
  const { theme, hero, features, name, tagline } = client

  return (
    <section className="showcase" style={theme} key={client.id}>
      <div className="showcase__hero">
        <span className="showcase__eyebrow">{hero.eyebrow}</span>
        <h1 className="showcase__title">{hero.title}</h1>
        <p className="showcase__subtitle">{hero.subtitle}</p>
        <button className="showcase__cta">{hero.cta}</button>
        <span className="showcase__brandtag">
          {name} · {tagline}
        </span>
      </div>

      <div className="showcase__features">
        {features.map((f) => (
          <article className="feature" key={f.title}>
            <span className="feature__icon" aria-hidden="true">
              {f.icon}
            </span>
            <h3 className="feature__title">{f.title}</h3>
            <p className="feature__text">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
