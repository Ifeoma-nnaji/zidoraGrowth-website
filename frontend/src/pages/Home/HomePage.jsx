import Hero from "../../components/Hero/Hero";
import Portfolio from "../../components/Portfolio/Portfolio";
import "./HomePage.css";

const offers = [
  {
    number: "01",
    title: "Website Launch",
    description:
      "Get a professional, mobile-friendly website that makes your business easy to understand and gives visitors a clear way to contact you.",
    includes: ["Website planning and design", "Mobile-friendly development", "Clear calls to action and enquiry options"],
    href: "/services/web-digital",
    link: "Explore website solutions",
  },
  {
    number: "02",
    title: "Lead System",
    description:
      "Bring the right people to your business and make it easier for them to take the next step, from first click to enquiry.",
    includes: ["Paid advertising campaigns", "Landing pages and lead forms", "Conversion tracking and reporting"],
    href: "/services/digital-marketing",
    link: "Explore lead generation",
  },
  {
    number: "03",
    title: "Monthly Growth",
    description:
      "Keep improving your digital presence with ongoing marketing support, useful insights, and practical changes based on results.",
    includes: ["Campaign monitoring and improvement", "Performance reviews and reporting", "Ongoing growth recommendations"],
    href: "/services/digital-marketing",
    link: "Explore growth support",
  },
];

const steps = [
  {
    number: "01",
    title: "Book a free call",
    description: "Tell us about your business, your goals, and what you need help with.",
  },
  {
    number: "02",
    title: "Get a clear plan",
    description: "We discuss the right solution, priorities, and next steps for your business.",
  },
  {
    number: "03",
    title: "Build and grow",
    description: "We get to work, keep you updated, and focus on helping your business move forward.",
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />

      <section className="home-intro" aria-label="About Zidora Growth">
        <div className="home-container">
          <p className="home-eyebrow">A CLEARER WAY TO GROW</p>
          <p className="home-intro__text">
            Zidora Growth helps businesses build a stronger online presence,
            attract potential customers, and turn more interest into real
            enquiries. We bring websites, marketing, and technology together
            so you can focus on running your business.
          </p>
        </div>
      </section>

      <section className="home-offers" id="services">
        <div className="home-container">
          <div className="home-section-heading">
            <p className="home-eyebrow">HOW WE CAN HELP</p>
            <h2>Three ways to move your business forward.</h2>
            <p>Choose the support that matches what your business needs right now.</p>
          </div>

          <div className="home-offers__grid">
            {offers.map((offer) => (
              <article className="home-offer-card" key={offer.number}>
                <span className="home-offer-card__number">{offer.number}</span>
                <h3>{offer.title}</h3>
                <p className="home-offer-card__description">{offer.description}</p>
                <ul>
                  {offer.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={offer.href} className="home-offer-card__link">
                  {offer.link} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-process">
        <div className="home-container">
          <div className="home-section-heading">
            <p className="home-eyebrow">SIMPLE FROM THE START</p>
            <h2>How it works</h2>
            <p>A straightforward process, from the first conversation to getting things moving.</p>
          </div>

          <div className="home-process__grid">
            {steps.map((step) => (
              <article className="home-process-step" key={step.number}>
                <span className="home-process-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Keep the portfolio on the homepage so the Our Work navigation link has a real destination. */}
      <Portfolio />

      <section className="home-final-cta">
        <div className="home-container home-final-cta__inner">
          <div>
            <p className="home-eyebrow">LET'S TALK ABOUT YOUR GOALS</p>
            <h2>Ready to take the next step?</h2>
            <p>Book a free call and let's talk about what your business needs.</p>
          </div>
          <a href="/contact" className="home-final-cta__button">
            Book a free call <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default HomePage;
