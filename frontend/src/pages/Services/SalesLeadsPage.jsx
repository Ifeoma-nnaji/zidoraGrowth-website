import "./SalesLeadsPage.css";

const services = [
  ["01", "Performance Marketing & Paid Media", "Plan and optimize paid campaigns around clear business goals, relevant audiences, and measurable outcomes.", "/services/sales-leads/performance-marketing"],
  ["02", "Lead Generation", "Attract relevant prospects, capture enquiries, and create more opportunities for your sales process.", "/services/sales-leads/lead-generation"],
  ["03", "Email Marketing", "Nurture prospects and customers with thoughtful campaigns, useful follow-ups, and targeted communication.", "/services/sales-leads/email-marketing"],
  ["04", "Paid Social Advertising", "Reach potential customers across social platforms and turn attention into qualified business opportunities.", "/services/sales-leads/paid-social"],
  ["05", "Conversion Rate Optimization", "Improve landing pages and customer journeys so more visitors take meaningful action.", "/services/sales-leads/conversion-optimization"],
  ["06", "Search Engine Optimization", "Strengthen your search visibility and help customers discover your business organically.", "/services/sales-leads/seo"],
  ["07", "Sales Funnel Development", "Build a clearer journey that guides prospects from first interest to enquiry and purchase.", "/services/sales-leads/sales-funnels"],
  ["08", "Marketing Analytics & Reporting", "Understand your leads, campaigns, and results with clear reporting and useful insights.", "/services/sales-leads/analytics-reporting"],
];

const SalesLeadsPage = () => (
  <main className="sales-leads-page">
    <section className="sales-leads-hero">
      <div className="sales-leads-hero__copy">
        <p className="sales-leads-eyebrow">ZIDORA GROWTH · SALES & LEADS</p>
        <h1>Work that turns interest into <em>opportunity.</em></h1>
        <p className="sales-leads-hero__description">
          We help businesses attract the right prospects, create better customer
          journeys, and turn more opportunities into enquiries and sales.
        </p>
        <a className="sales-leads-link" href="/contact">Talk to our team <span>⟶</span></a>
      </div>
      <div className="sales-leads-hero__image" role="img" aria-label="Creative team collaborating around a table">
        <div className="sales-leads-hero__image-caption">
          <span>SALES & LEAD GENERATION</span>
          <strong>From attention to action.</strong>
        </div>
      </div>
    </section>

    <section className="sales-leads-intro">
      <div className="sales-leads-container sales-leads-intro__inner">
        <p className="sales-leads-eyebrow">GROW WITH PURPOSE</p>
        <h2>More than traffic. More than clicks. <em>Real business progress.</em></h2>
        <p>
          Sustainable growth comes from connecting the right marketing activity
          to a clear customer journey. We bring lead generation, conversion
          strategy, and performance insight together to help your business move
          forward.
        </p>
      </div>
    </section>

    <section className="sales-leads-work" id="sales-leads-services">
      <div className="sales-leads-container">
        <div className="sales-leads-work__heading">
          <div>
            <p className="sales-leads-eyebrow">HOW WE CAN HELP</p>
            <h2>Built around the work that makes a <em>difference.</em></h2>
          </div>
          <p>Explore the services that help attract prospects, improve conversion, and support stronger sales outcomes.</p>
        </div>

        <div className="sales-leads-services-grid">
          {services.map(([number, title, description, link]) => (
            <a className="sales-leads-service" href={link} key={number}>
              <span className="sales-leads-service__number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="sales-leads-service__more">Explore service <b>⟶</b></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section className="sales-leads-process">
      <div className="sales-leads-container">
        <p className="sales-leads-eyebrow">A CLEARER WAY FORWARD</p>
        <h2>Understand. Build. <em>Improve.</em></h2>
        <div className="sales-leads-process__steps">
          <article><span>01</span><h3>Understand</h3><p>We learn about your offer, audience, sales goals, and current customer journey.</p></article>
          <article><span>02</span><h3>Plan</h3><p>We identify the right channels and opportunities for attracting and converting prospects.</p></article>
          <article><span>03</span><h3>Activate</h3><p>We put the agreed campaigns, funnels, and conversion improvements into action.</p></article>
          <article><span>04</span><h3>Improve</h3><p>We review performance, learn from the data, and identify the next opportunities.</p></article>
        </div>
      </div>
    </section>

    <section className="sales-leads-cta">
      <div className="sales-leads-container sales-leads-cta__inner">
        <div><p className="sales-leads-eyebrow">LET'S MAKE PROGRESS</p><h2>Ready to create more meaningful sales opportunities?</h2></div>
        <a className="sales-leads-link" href="/contact">Get in touch <span>⟶</span></a>
      </div>
    </section>
  </main>
);

export default SalesLeadsPage;
