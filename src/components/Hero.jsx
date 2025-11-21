function Hero({ title, subtitle, ctaLabel, ctaHref }) {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {ctaLabel && (
          <a href={ctaHref} className="btn-primary">
            {ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}

export default Hero;
