import "./Services.css";

const highlights = [
  {
    value: "06",
    label: "Core Service Areas",
    description: "Focused digital and technology services for growing businesses.",
  },
  {
    value: "360°",
    label: "Digital Strategy",
    description: "Marketing and technology working together to support growth.",
  },
  {
    value: "AI",
    label: "Smarter Operations",
    description: "Automation solutions designed to simplify everyday work.",
  },
  {
    value: "1:1",
    label: "Practical Coaching",
    description: "Personalized guidance for aspiring software developers.",
  },
];

const serviceColumns = [
  [
    {
      number: "01",
      title: "Search Engine Marketing (SEM)",
      description:
        "Reach potential customers through targeted search engine marketing campaigns designed around your business goals.",
      items: [
        "Google Search Ads",
        "Paid Search Campaigns",
        "Keyword Targeting",
        "Campaign Optimization",
      ],
    },
    {
      number: "02",
      title: "Website Design, Development & Management",
      description:
        "From planning and building a new website to improving an existing one, we create clear, responsive website experiences that help businesses present themselves professionally and turn visitors into customers.",
      subservices: [
        {
          title: "Business Website Design",
          description:
            "Professional websites that introduce your business, explain what you offer, and make it easy for customers to contact you.",
          items: [
            "Business and company websites",
            "Page structure and navigation",
            "Responsive layouts for mobile, tablet, and desktop",
            "Contact and enquiry forms",
          ],
        },
        {
          title: "E-commerce Website Development",
          description:
            "Online stores that allow customers to browse products, learn about what you sell, and place orders.",
          items: [
            "Online store setup",
            "Product and category pages",
            "Shopping cart and checkout setup",
            "Customer-friendly store navigation",
          ],
        },
        {
          title: "Landing Page Design",
          description:
            "Focused pages created around a specific offer, campaign, product, or service, with a clear next step for visitors.",
          items: [
            "Campaign and promotional landing pages",
            "Clear calls to action",
            "Lead and enquiry forms",
            "Mobile-friendly page layouts",
          ],
        },
        {
          title: "Website Redesign & Revamp",
          description:
            "Give an existing website a more modern look and a clearer customer journey, with improvements focused on usability and conversions.",
          items: [
            "Visual and layout improvements",
            "Navigation and user experience updates",
            "Mobile responsiveness improvements",
            "Clearer page messaging and calls to action",
          ],
        },
        {
          title: "Website Content Development",
          description:
            "Plan and create the words and page content your website needs to communicate clearly, build trust, and help visitors understand your business.",
          items: [
            "Homepage content",
            "About Us and company profile content",
            "Service and product descriptions",
            "Website copywriting and calls to action",
            "SEO-friendly website content",
            "Landing page copy",
          ],
        },
      ],
    },
    {
      number: "03",
      title: "Google Display Network Ads",
      description:
        "Build brand awareness and reach relevant audiences across websites and apps through Google Display advertising.",
      items: [
        "Display Ad Campaigns",
        "Audience Targeting",
        "Remarketing Campaigns",
        "Ad Performance Monitoring",
      ],
    },
  ],
  [
    {
      number: "04",
      title: "Search Engine Optimization (SEO)",
      description:
        "Improve your website's visibility in search engines and help potential customers discover your business organically.",
      items: [
        "On-Page SEO",
        "Technical SEO",
        "Keyword Research",
        "Content Optimization",
      ],
    },
  ],
];

const additionalServices = [
  {
    number: "05",
    title: "AI & Business Automation",
    description:
      "Reduce repetitive work and explore smarter ways to manage customer interactions and business processes.",
    items: [
      "AI Customer Support",
      "Email Reply Automation",
      "Document Processing",
      "Report Generation",
      "WhatsApp Automation",
      "Business Workflow Automation",
    ],
  },
  {
    number: "06",
    title: "Tech & Software Engineering Coaching",
    description:
      "Learn to build real-world software projects, develop practical coding skills, and prepare for junior software development opportunities.",
    items: [
      "Software Development Coaching",
      "Software Engineering Coaching",
      "Real-World Project Building",
      "Portfolio Development",
      "Git & GitHub",
      "Frontend & Backend Development",
      "API Development",
      "Database Development",
      "Junior Developer Preparation",
    ],
  },
];

const ServiceAccordion = ({ service }) => (
  <details className="services__accordion">
    <summary>
      <span className="services__accordion-number">{service.number}</span>
      <span className="services__accordion-title">{service.title}</span>
      <span className="services__accordion-icon" aria-hidden="true">
        +
      </span>
    </summary>

    <div className="services__accordion-content">
      <p>{service.description}</p>

      {service.subservices ? (
        <div className="services__subservices">
          {service.subservices.map((subservice) => (
            <details className="services__subservice" key={subservice.title}>
              <summary>
                <span>{subservice.title}</span>
                <span className="services__accordion-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="services__subservice-content">
                <p>{subservice.description}</p>
                <ul>
                  {subservice.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <ul>
          {service.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  </details>
);

const Services = () => {
  return (
    <section className="services section" id="services">
      <div className="services__container container">
        <header className="services__header">
          <p className="services__eyebrow">STRATEGY · TECHNOLOGY · GROWTH</p>

          <h2 className="services__title">
            Digital Solutions Built for
            <span> Real Business Growth</span>
          </h2>

          <p className="services__intro-description">
            We help startups, small businesses, and growing brands strengthen
            their digital presence through digital marketing, website
            development, AI automation, and practical technology coaching.
          </p>
        </header>

        <div className="services__highlights">
          {highlights.map((highlight) => (
            <article className="services__highlight" key={highlight.value}>
              <strong>{highlight.value}</strong>
              <h3>{highlight.label}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>

        <div className="services__list-heading">
          <h3>Explore Our Services</h3>
          <p>
            Find the right solutions for your business, digital presence, or
            technology journey.
          </p>
        </div>

        <div className="services__accordion-grid">
          {serviceColumns.map((column, columnIndex) => (
            <div className="services__accordion-column" key={columnIndex}>
              {column.map((service) => (
                <ServiceAccordion service={service} key={service.number} />
              ))}
            </div>
          ))}
        </div>

        <div className="services__additional">
          <div className="services__list-heading">
            <h3>More Ways We Help You Grow</h3>
            <p>
              Discover our AI automation solutions and practical technology
              coaching.
            </p>
          </div>

          <div className="services__accordion-grid">
            {additionalServices.map((service) => (
              <div
                className="services__accordion-column"
                key={service.number}
              >
                <ServiceAccordion service={service} />
              </div>
            ))}
          </div>
        </div>

        <div className="services__bottom">
          <div>
            <h3>Ready to take the next step?</h3>
            <p>
              Tell us what you want to achieve, and let's explore the options.
            </p>
          </div>

          <a href="/contact" className="services__button">
            GET A FREE QUOTE <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
