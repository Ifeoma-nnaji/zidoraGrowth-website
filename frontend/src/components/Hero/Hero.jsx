import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container container">
        <div className="hero__content">
          <p className="hero__eyebrow" aria-label="Explore our services">
            <Link to="/services/digital-marketing">DIGITAL MARKETING</Link>
            <span aria-hidden="true">·</span>
            <Link to="/services/web-digital">WEBSITE DESIGN</Link>
            <span aria-hidden="true">·</span>
            <Link to="/services/ugc-creative">UGC</Link>
            <span aria-hidden="true">·</span>
            <Link to="/services/sales-leads">SALES &amp; LEADS</Link>
          </p>
          <h1 className="hero__title">
            We help businesses
            <br />
            <span>grow and scale</span>
            <br />
            digitally.
          </h1>
          <p className="hero__description">
            Build a stronger online presence, attract the right customers,
            and turn more website visitors into qualified leads and paying
            customers with digital strategies designed around your business goals.
          </p>
          <div className="hero__actions">
            <a href="/contact" className="hero__button hero__button--primary">
              <span>Book a free call</span>
              <span className="hero__button-arrow" aria-hidden="true">→</span>
            </a>
            <a href="https://wa.me/447472367012" className="hero__text-link" target="_blank" rel="noopener noreferrer">
              WhatsApp us <span aria-hidden="true">↗</span>
            </a>
            <a href="/#our-work" className="hero__text-link">
              See our work <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <img
            className="hero__photo"
            src="https://images.unsplash.com/photo-1573166654059-ea1dfc013353?auto=format&fit=crop&fm=jpg&q=85&w=1400"
            alt="Black woman working on a laptop in a bright, modern workspace"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
