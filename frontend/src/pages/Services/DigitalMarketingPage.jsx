import "./DigitalMarketingPage.css";

const DigitalMarketingPage = () => {
  const services = [
    {
      number: "01",
      title: "Google Ads",
      description:
        "Reach people actively searching for your products or services with carefully structured search, display, and campaign strategies.",
    },
    {
      number: "02",
      title: "Meta Ads",
      description:
        "Connect with potential customers across Facebook and Instagram through audience-led campaigns built to generate awareness, leads, and sales.",
    },
    {
      number: "03",
      title: "TikTok Ads",
      description:
        "Put your business in front of engaged audiences with short-form video advertising designed to capture attention and encourage action.",
    },
    {
      number: "04",
      title: "LinkedIn Ads",
      description:
        "Reach relevant professionals, decision-makers, and business audiences with targeted campaigns that support your B2B goals.",
    },
    {
      number: "05",
      title: "Campaign Management",
      description:
        "Plan, launch, manage, and optimize your advertising campaigns so each activity supports a clear business objective.",
    },
    {
      number: "06",
      title: "Creative Testing",
      description:
        "Test different messages, visuals, formats, and audience approaches to understand what captures attention and performs best.",
    },
    {
      number: "07",
      title: "Performance Reporting",
      description:
        "Understand how your campaigns are performing through clear reporting on results, opportunities, and next steps.",
    },
    {
      number: "08",
      title: "Conversion Tracking",
      description:
        "Measure meaningful actions such as enquiries, purchases, and sign-ups to make better-informed marketing decisions.",
    },
  ];

  return (
    <main className="digital-marketing-page">
      <section className="digital-marketing-hero">
        <div className="digital-marketing-hero__overlay" />
        <div className="container digital-marketing-hero__container">
          <div className="digital-marketing-hero__content">
            <p className="digital-marketing-hero__label">
              PERFORMANCE-LED DIGITAL MARKETING
            </p>
            <h1>
              Marketing that moves your business <span>forward.</span>
            </h1>
            <p className="digital-marketing-hero__description">
              We plan, manage, and optimize advertising campaigns that help
              businesses reach the right people, generate quality leads, and
              make every marketing decision count.
            </p>
            <div className="digital-marketing-hero__actions">
              <a
                href="/contact"
                className="digital-marketing-page__button digital-marketing-page__button--primary"
              >
                Let&apos;s talk about growth <span>↗</span>
              </a>
              <a
                href="#digital-marketing-services"
                className="digital-marketing-page__text-link"
              >
                Explore our services <span>↓</span>
              </a>
            </div>
          </div>
          <div className="digital-marketing-hero__note">
            <span className="digital-marketing-hero__note-line" />
            <p>Clear strategy. Smarter campaigns. Measurable progress.</p>
          </div>
        </div>
        <a className="digital-marketing-hero__scroll" href="#digital-marketing-intro">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </section>

      <section id="digital-marketing-intro" className="digital-marketing-intro">
        <div className="container digital-marketing-intro__grid">
          <div>
            <p className="digital-marketing-page__label">MAKE YOUR MARKETING COUNT</p>
            <h2>Good marketing is not guesswork. It is <span>intentional.</span></h2>
          </div>
          <div className="digital-marketing-intro__copy">
            <p>
              Your business deserves more than campaigns that simply spend
              money. It needs a clear plan, thoughtful creative, reliable
              tracking, and regular insight into what is working.
            </p>
            <p>
              Zidora Growth brings these pieces together to help you make
              informed decisions and build campaigns around your business goals.
            </p>
          </div>
        </div>
      </section>

      <section id="digital-marketing-services" className="digital-marketing-services">
        <div className="container">
          <div className="digital-marketing-services__heading">
            <div>
              <p className="digital-marketing-page__label">WHAT WE DO</p>
              <h2>Everything your campaigns need to <span>perform.</span></h2>
            </div>
            <p>
              From choosing the right advertising platforms to understanding
              results, we help you bring the important parts of digital
              advertising together.
            </p>
          </div>

          <div className="digital-marketing-services__grid">
            {services.map((service) => (
              <article className="digital-marketing-service-card" key={service.number}>
                <span className="digital-marketing-service-card__number">
                  {service.number}
                </span>
                <div className="digital-marketing-service-card__content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <span className="digital-marketing-service-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="digital-marketing-process">
        <div className="container">
          <div className="digital-marketing-process__heading">
            <p className="digital-marketing-page__label">HOW WE WORK</p>
            <h2>From first idea to <span>better results.</span></h2>
          </div>
          <div className="digital-marketing-process__grid">
            <article>
              <span>01</span>
              <h3>Understand</h3>
              <p>We learn about your business, audience, goals, and current challenges.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Plan</h3>
              <p>We shape a practical campaign approach around your objectives and budget.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Launch & test</h3>
              <p>We launch campaigns, test creative, and monitor the signals that matter.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Measure & improve</h3>
              <p>We report on performance and use the findings to guide the next steps.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="digital-marketing-cta">
        <div className="container digital-marketing-cta__inner">
          <div>
            <p className="digital-marketing-page__label">LET&apos;S GET STARTED</p>
            <h2>Ready to make your marketing work harder?</h2>
            <p>Tell us what you want to achieve. We&apos;ll help you explore the right next step.</p>
          </div>
          <a
            href="/contact"
            className="digital-marketing-page__button digital-marketing-page__button--primary"
          >
            Get in touch <span>↗</span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingPage;
