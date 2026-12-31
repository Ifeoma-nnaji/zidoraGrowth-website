import "./UGCCreativePage.css";

const services = [
  ["01", "UGC Video Ads", "Authentic, creator-style videos that introduce products, explain benefits, and give audiences a relatable reason to take action.", "/services/ugc-creative/ugc-video-ads"],
  ["02", "AI-Powered Creative Production", "Thoughtful use of AI tools to develop concepts, visual assets, and creative variations that support real campaign goals.", "/services/ugc-creative/ai-creative-production"],
  ["03", "Ad Graphic Design", "Clear, polished advertising graphics that communicate your offer and make your brand stand out across digital channels.", "/services/ugc-creative/ad-graphic-design"],
  ["04", "Product Demo Videos", "Product-focused videos that show how something works, highlight useful features, and answer customer questions.", "/services/ugc-creative/product-demo-videos"],
  ["05", "Testimonial-Style Ad Creatives", "Story-led creative concepts that communicate customer experiences and build confidence in your products or services.", "/services/ugc-creative/testimonial-ads"],
  ["06", "Short-Form Video Ads", "Vertical video content designed for placements such as Instagram Reels, TikTok, and Facebook.", "/services/ugc-creative/short-form-video-ads"],
  ["07", "Creative Editing & Variations", "Edit, resize, and adapt creative assets into variations for different platforms, audiences, and campaign tests.", "/services/ugc-creative/creative-editing"],
];

const UGCCreativePage = () => (
  <main className="ugc-creative-page">
    <section className="ugc-creative-hero">
      <div className="ugc-creative-hero__copy">
        <p className="ugc-creative-eyebrow">ZIDORA GROWTH · CREATIVE PRODUCTION</p>
        <h1>Creative that captures attention. <em>Content that moves people.</em></h1>
        <p className="ugc-creative-hero__description">
          We produce UGC-style videos, advertising graphics, and considered
          creative assets that help brands tell their story and connect with
          the people they want to reach.
        </p>
        <a className="ugc-creative-button" href="/contact">Let's create something <span>↗</span></a>
      </div>
      <div className="ugc-creative-hero__visual" role="img" aria-label="Creative team working on a digital advertising campaign in a studio">
        <div className="ugc-creative-hero__visual-note">
          <span>IDEAS INTO CREATIVE</span>
          <strong>Made to connect.</strong>
        </div>
      </div>
    </section>

    <section className="ugc-creative-intro">
      <div className="ugc-creative-container">
        <p className="ugc-creative-eyebrow">CONTENT WITH A PURPOSE</p>
        <h2>Good creative does more than look good. It gives people a <em>reason to care.</em></h2>
        <p>
          Every creative asset should have a job to do. We bring together
          clear messaging, strong visuals, and the right formats to help your
          business present its offer and support its marketing campaigns.
        </p>
      </div>
    </section>

    <section className="ugc-creative-services" id="ugc-creative-services">
      <div className="ugc-creative-container">
        <div className="ugc-creative-services__heading">
          <div><p className="ugc-creative-eyebrow">WHAT WE CREATE</p><h2>Creative built around your <em>brand and goals.</em></h2></div>
          <p>Explore our creative production services, from creator-style videos to campaign-ready graphics and edits.</p>
        </div>
        <div className="ugc-creative-services__list">
          {services.map(([number, title, description, href]) => (
            <a className="ugc-creative-service" href={href} key={number}>
              <span className="ugc-creative-service__number">{number}</span>
              <div><h3>{title}</h3><p>{description}</p><span className="ugc-creative-service__link">Explore service <b>⟶</b></span></div>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section className="ugc-creative-process">
      <div className="ugc-creative-container">
        <p className="ugc-creative-eyebrow">OUR CREATIVE PROCESS</p>
        <h2>From the first idea to the <em>final asset.</em></h2>
        <div className="ugc-creative-process__steps">
          <article><span>01</span><h3>Understand</h3><p>We learn about your brand, audience, offer, and the purpose of the campaign.</p></article>
          <article><span>02</span><h3>Concept</h3><p>We develop creative directions, messages, and formats suited to your goals.</p></article>
          <article><span>03</span><h3>Create</h3><p>We produce and edit the agreed videos, graphics, and campaign assets.</p></article>
          <article><span>04</span><h3>Refine</h3><p>We prepare variations and improve the creative based on feedback and performance.</p></article>
        </div>
      </div>
    </section>

    <section className="ugc-creative-cta">
      <div className="ugc-creative-container ugc-creative-cta__inner">
        <div><p className="ugc-creative-eyebrow">LET'S MAKE IT REAL</p><h2>Have a campaign in mind? Let's bring the creative to life.</h2></div>
        <a className="ugc-creative-button" href="/contact">Get in touch <span>↗</span></a>
      </div>
    </section>
  </main>
);

export default UGCCreativePage;
