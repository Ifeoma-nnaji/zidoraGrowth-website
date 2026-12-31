import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const serviceGroups = [
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    links: [
      ["Google Ads", "/services/digital-marketing/google-ads"],
      ["Meta Ads", "/services/digital-marketing/meta-ads"],
      ["TikTok Ads", "/services/digital-marketing/tiktok-ads"],
      ["LinkedIn Ads", "/services/digital-marketing/linkedin-ads"],
      ["Campaign Management", "/services/digital-marketing/campaign-management"],
      ["Creative Testing", "/services/digital-marketing/creative-testing"],
      ["Performance Reporting", "/services/digital-marketing/performance-reporting"],
      ["Conversion Tracking", "/services/digital-marketing/conversion-tracking"],
    ],
  },
  {
    label: "Sales & Leads",
    href: "/services/sales-leads",
    links: [
      ["Performance Marketing & Paid Media", "/services/sales-leads/performance-marketing"],
      ["Lead Generation", "/services/sales-leads/lead-generation"],
      ["Email Marketing", "/services/sales-leads/email-marketing"],
      ["Paid Social Advertising", "/services/sales-leads/paid-social"],
      ["Conversion Rate Optimization", "/services/sales-leads/conversion-optimization"],
      ["Search Engine Optimization", "/services/sales-leads/seo"],
      ["Sales Funnel Development", "/services/sales-leads/sales-funnels"],
      ["Marketing Analytics & Reporting", "/services/sales-leads/analytics-reporting"],
    ],
  },
  {
    label: "Website Design",
    href: "/services/web-digital",
    links: [
      ["Website Design", "/services/web-digital/website-design"],
      ["Website Redesign", "/services/web-digital/website-redesign"],
      ["E-commerce Websites", "/services/web-digital/ecommerce"],
      ["Website Maintenance", "/services/web-digital/website-maintenance"],
    ],
  },
  {
    label: "UGC & Ad Creative",
    href: "/services/ugc-creative",
    links: [
      ["UGC Video Ads", "/services/ugc-creative/ugc-video-ads"],
      ["AI-Powered Creative Production", "/services/ugc-creative/ai-creative-production"],
      ["Ad Graphic Design", "/services/ugc-creative/ad-graphic-design"],
      ["Product Demo Videos", "/services/ugc-creative/product-demo-videos"],
      ["Testimonial-Style Ad Creatives", "/services/ugc-creative/testimonial-ads"],
      ["Short-Form Video Ads", "/services/ugc-creative/short-form-video-ads"],
      ["Creative Editing & Variations", "/services/ugc-creative/creative-editing"],
    ],
  },
  {
    label: "Tech Coaching",
    href: "/services/tech-coaching",
    links: [
      ["Learn to Code", "/services/tech-coaching/learn-to-code"],
      ["Real-World Projects", "/services/tech-coaching/real-world-projects"],
      ["Portfolio Development", "/services/tech-coaching/portfolio"],
      ["Junior Developer Career Preparation", "/services/tech-coaching/junior-career"],
    ],
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState("");

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setExpandedService("");
  };

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMobileMenu();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("navigation-open");

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("navigation-open");
    };
  }, [mobileMenuOpen]);

  return (
    <header className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo" aria-label="Zidora Growth home" onClick={closeMobileMenu}>
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 80 80">
              <path d="M10 20 H60 L20 60 H70" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
              <path d="M46 14 H67 V35" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
              <path d="M67 14 L27 60" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
            </svg>
          </span>
          <span className="navbar__brand">
            <strong>ZIDORA</strong>
            <small>GROWTH</small>
          </span>
        </Link>

        <nav id="primary-navigation" className={`navbar__links ${mobileMenuOpen ? "navbar__links--open" : ""}`} aria-label="Main navigation">
          <Link className="navbar__mobile-home" to="/" onClick={closeMobileMenu}>Home</Link>

          {serviceGroups.map((group) => {
            const expanded = expandedService === group.label;
            return (
              <div className="navbar__item navbar__item--dropdown" key={group.label}>
                <div className="navbar__item-row">
                  <Link to={group.href} onClick={closeMobileMenu}>{group.label}</Link>
                  <button
                    className="navbar__submenu-toggle"
                    type="button"
                    aria-label={`${expanded ? "Collapse" : "Expand"} ${group.label} links`}
                    aria-expanded={expanded}
                    onClick={() => setExpandedService(expanded ? "" : group.label)}
                  >
                    <span className="navbar__chevron" aria-hidden="true">⌄</span>
                  </button>
                </div>
                <div className={`navbar__dropdown ${expanded ? "navbar__dropdown--open" : ""}`}>
                  {group.links.map(([label, href]) => (
                    <Link key={href} to={href} onClick={closeMobileMenu}>{label}</Link>
                  ))}
                </div>
              </div>
            );
          })}

          <a className="navbar__direct-link" href="/#our-work" onClick={closeMobileMenu}>Our Work</a>
          <Link className="navbar__direct-link" to="/about" onClick={closeMobileMenu}>About</Link>
          <Link className="navbar__direct-link" to="/blog" onClick={closeMobileMenu}>Blog</Link>
          <Link className="navbar__mobile-contact" to="/contact" onClick={closeMobileMenu}>Let&apos;s Talk <span aria-hidden="true">↗</span></Link>
        </nav>

        <Link to="/contact" className="navbar__cta" onClick={closeMobileMenu}>Let&apos;s Talk</Link>

        <button
          type="button"
          className={`navbar__menu ${mobileMenuOpen ? "navbar__menu--open" : ""}`}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
      {mobileMenuOpen && <button className="navbar__backdrop" type="button" aria-label="Close navigation menu" onClick={closeMobileMenu} />}
    </header>
  );
};

export default Navbar;
