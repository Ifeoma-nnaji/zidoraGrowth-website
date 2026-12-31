import "./Portfolio.css";

const projects = [
  {
    number: "01",
    category: "Property Management App",
    title: "RentDocs",
    description:
      "A completed property management application built to help landlords manage properties, tenants, rent records, and essential rental activities in one place.",
    url: "https://rentdocs-wq3n.vercel.app",
    actionLabel: "View Live Project",
    previewLabel: "RENTDOCS",
    previewTitle: "Property management, made easier.",
    previewDetail: "Explore the completed RentDocs application",
    previewClass: "portfolio__preview--rentdocs",
  },
  {
    number: "02",
    category: "E-commerce Website",
    title: "Zidora Naturals",
    description:
      "An online wellness store created to help customers discover and shop natural wellness products through a dedicated e-commerce experience.",
    url: "https://zidora-frontend.vercel.app/",
    actionLabel: "Visit Live Website",
    previewLabel: "ZIDORA NATURALS",
    previewTitle: "Discover your natural wellness.",
    previewDetail: "Explore the online store",
    previewClass: "portfolio__preview--naturals",
  },
  {
    number: "03",
    category: "Property Sales & Rentals",
    title: "Ocean Pyramids Properties & Rentals",
    description:
      "A property website showcasing homes and accommodation, helping people explore property sales, purchases, and rental opportunities.",
    url: "https://www.oceanpyramidproperties.com/",
    actionLabel: "Visit Live Website",
    previewLabel: "OCEAN PYRAMIDS",
    previewTitle: "Find a place to call home.",
    previewDetail: "Explore property sales and rentals",
    previewClass: "portfolio__preview--ocean",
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
                <div className={`portfolio__preview ${project.previewClass}`}>
                  <span className="portfolio__preview-brand">{project.previewLabel}</span>
                  <strong>{project.previewTitle}</strong>
                  <span className="portfolio__preview-detail">{project.previewDetail} ↗</span>
                </div>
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
    </section>
  );
};

export default Portfolio;
