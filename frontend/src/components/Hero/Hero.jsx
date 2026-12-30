import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span>Digital Marketing</span>
            <span>/</span>
            <span>Web & Digital Solutions</span>
            <span>/</span>
            <span>AI & Automation</span>
          </div>

          <h1 className="hero__title">
            We help businesses
            <br />
            <span>grow and scale</span>
            <br />
            digitally.
          </h1>

          <p className="hero__description">
            Build a stronger online presence, attract more potential customers,
            and turn more visits into enquiries with digital solutions designed
            around your business goals.
          </p>

          <div className="hero__actions">
            <a href="/contact" className="hero__button hero__button--primary">
              <span>Book a free call</span>
              <span className="hero__button-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__circle">
            <div className="hero__circle-image">
              <img
                src="/images/zidora-hero-circle.png"
                alt=""
                fetchPriority="high"
              />
            </div>
            <span className="hero__dot hero__dot--top"></span>
            <span className="hero__dot hero__dot--left"></span>
            <span className="hero__dot hero__dot--right"></span>
            <span className="hero__ring hero__ring--top"></span>
            <span className="hero__ring hero__ring--bottom"></span>
            <span className="hero__ring hero__ring--right"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
