import "./Portfolio.css";

const projects = [
  {
    number: "01",
    category: "Property Management App",
    title: "RentDocs",
    description:
      "A completed property management application built to help landlords manage properties, tenants, rent records, and essential rental activities in one place.",
    url: "https://rentdocs-wq3n.vercel.app/",
    image: "/images/portfolio/rentdocs-homepage.jpg",
    imageAlt: "Screenshot of the RentDocs live application homepage",
    actionLabel: "View Live Project",
  },
  {
    number: "02",
    category: "E-commerce Website",
    title: "Zidora Naturals",
    description:
      "An online wellness store created to help customers discover and shop natural wellness products through a dedicated e-commerce experience.",
    url: "https://zidora-frontend.vercel.app/",
    image: "/images/portfolio/zidora-naturals-homepage.jpg",
    imageAlt: "Screenshot of the Zidora Naturals live online store homepage",
    actionLabel: "Visit Live Website",
  },
  {
    number: "03",
    category: "Property Sales & Rentals",
    title: "Ocean Pyramids Properties & Rentals",
    description:
      "A property website showcasing homes and accommodation, helping people explore property sales, purchases, and rental opportunities.",
    url: "https://www.oceanpyramidproperties.com/",
    image: "/images/portfolio/ocean-pyramid-homepage.jpg",
    imageAlt: "Screenshot of the Ocean Pyramid Properties live homepage",
    actionLabel: "Visit Live Website",
  },
];


const experienceCards = [
  {
    number: "01",
    title: "A website that works for your business.",
    text: "A clear digital presence, thoughtful design, and a straightforward journey that helps visitors understand what you offer and how to take the next step.",
    tone: "dark",
    label: "WEBSITE DESIGN",
  },
  {
    number: "02",
    title: "Technology built around real needs.",
    text: "Practical digital tools designed to bring important information, everyday tasks, and useful features together in one accessible experience.",
    tone: "image",
    label: "WEB APPLICATIONS",
  },
  {
    number: "03",
    title: "A store that makes browsing easier.",
    text: "A considered e-commerce experience that helps customers explore products, understand the offer, and move naturally toward making an enquiry or purchase.",
    tone: "light",
    label: "E-COMMERCE",
  },
  {
    number: "04",
    title: "A partner focused on your next step.",
    text: "From the first conversation to launch, the aim is to understand your goals, communicate clearly, and build a solution that supports your business.",
    tone: "green",
    label: "OUR APPROACH",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio" id="our-work">
      <div className="portfolio__container container">
        <div className="portfolio__intro">
          <div>
            <p className="portfolio__eyebrow">SELECTED PROJECTS</p>
            <h2 className="portfolio__title">
              Our work.
              <span>Real-world projects.</span>
            </h2>
          </div>
          <p className="portfolio__description">
            Explore websites and software applications we have designed and
            developed. Open each live project to see the work in action.
          </p>
        </div>

        <div className="portfolio__list">
          {projects.map((project) => (
            <article className="portfolio__item" key={project.title}>
              <a
                className="portfolio__project-preview"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live ${project.title} project`}
              >
                <img
                  className="portfolio__screenshot"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                />
              </a>

              <div className="portfolio__content">
                <div className="portfolio__content-heading">
                  <span className="portfolio__number">{project.number}</span>
                  <p className="portfolio__category">{project.category}</p>
                </div>
                <h3>{project.title}</h3>
                <p className="portfolio__item-description">{project.description}</p>
                <a
                  href={project.url}
                  className="portfolio__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.actionLabel}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="portfolio__container container">
      <section className="portfolio-experience" aria-labelledby="portfolio-experience-title">
        <div className="portfolio-experience__heading">
          <div>
            <p className="portfolio__eyebrow">THE EXPERIENCE</p>
            <h2 id="portfolio-experience-title">Thoughtful work.<span>Built around real goals.</span></h2>
          </div>
          <p>Every project starts with understanding what matters to the business and creating a digital experience with a clear purpose.</p>
        </div>

        <div className="portfolio-experience__grid">
          {experienceCards.map((card) => (
            <article className={`portfolio-quote-card portfolio-quote-card--${card.tone}`} key={card.number}>
              <span className="portfolio-quote-card__mark" aria-hidden="true">“</span>
              <p className="portfolio-quote-card__text">{card.text}</p>
              <div className="portfolio-quote-card__footer">
                <span>{card.label}</span>
                <strong>{card.title}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="portfolio-experience__note">Our project principles and service commitments — not client testimonials.</p>
      </section>
      </div>
    </section>
  );
};

export default Portfolio;
