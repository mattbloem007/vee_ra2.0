import React from "react";
import Layout from "../components/layout";
import SEO from "../components/seo";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql, Link } from "gatsby";

const VALUES = [
  {
    title: "Sustainability",
    description:
      "We choose cacao grown with care for the land, and packaging made to be reused, refilled or recycled.",
    icon: (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    ),
  },
  {
    title: "Integrity",
    description:
      "Short ingredient lists, honest claims, and a clear answer to every question about what's in your cup.",
    icon: (
      <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
    ),
  },
  {
    title: "Dignity",
    description:
      "The people who grow our cacao deserve fair pay, respect and a real relationship, not to stay invisible at the end of a supply chain.",
    icon: (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    ),
  },
  {
    title: "Compassion",
    description:
      "For the farmers, for the forest, and for you. Our blends are made to support a slower, kinder pace of life.",
    icon: (
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    ),
  },
];

const ValuesPage = () => {
  const data = useStaticQuery(graphql`
    query ValuesPageQuery {
      contentfulValues {
        valuesImage {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
        commitmentImage {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
      }
    }
  `);

  const valuesData = data?.contentfulValues;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Our Values | Vee/Ra Botanical Blends",
    "description":
      "The principles that guide every decision we make and every blend we create at Vee/Ra: sustainability, integrity, dignity and compassion.",
    "url": "https://www.veera.co.za/values/",
    "@id": "https://www.veera.co.za/values/#webpage",
    "isPartOf": { "@id": "https://www.veera.co.za/#website" },
    "inLanguage": "en",
  };

  return (
    <Layout>
      <SEO
        title="Our Values"
        description="Discover the values behind Vee/Ra: sustainability, integrity, dignity and compassion. Honest real cacao drinks and botanical blends, slowly crafted in Cape Town."
        keywords="Vee/Ra values, sustainability, ethical sourcing, direct trade cacao, botanical blends, Cape Town"
        structuredData={structuredData}
      />

      <div className="values-page">
        <div className="container">
          {/* Hero Section */}
          <div className="values-hero">
            <div className="values-hero__content">
              <h1 className="values-hero__title">OUR VALUES</h1>
              <p className="values-hero__subtitle">
                The principles that guide every decision we make and every blend we create
              </p>
            </div>
          </div>

          {/* Values Introduction */}
          <section className="values-section values-section--intro">
            <div className="values-section__content">
              <div className="values-section__text">
                <h2>What we stand for</h2>
                <p>
                  We believe a single honest cup can bring us back into rhythm with our bodies,
                  with each other, and with the people and plants who feed us.
                </p>
                <p>
                  Vee/Ra makes real cacao drinks and botanical blends to be enjoyed slowly,
                  every day, as a ritual of returning to yourself.
                </p>
              </div>
              <div className="values-section__image">
                {valuesData?.valuesImage ? (
                  <GatsbyImage
                    image={getImage(valuesData.valuesImage)}
                    alt={valuesData.valuesImage.title || "Vee/Ra values and principles"}
                    className="values-section__img"
                  />
                ) : null}
              </div>
            </div>
          </section>

          {/* Values Grid */}
          <section className="values-section values-section--grid">
            <div className="values-section__header">
              <h2>Our Core Values</h2>
              <p>Four pillars that form the foundation of everything we do</p>
            </div>

            <div className="values-grid">
              {VALUES.map((value) => (
                <div key={value.title} className="value-category">
                  <div className="value-category__icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <g fill="currentColor">{value.icon}</g>
                    </svg>
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Commitment Section */}
          <section className="values-section values-section--commitment">
            <div className="values-section__content values-section__content--reversed">
              <div className="values-section__text">
                <h2>Our Commitment to You</h2>
                <p>
                  Every blend we make is a reflection of these values. We're committed to
                  transparency, quality, and the belief that good daily rituals should be
                  simple, honest, and deeply connected to the natural world.
                </p>
                <p>
                  When you choose Vee/Ra, you're choosing real cacao, short ingredient lists
                  and a slower, kinder pace of life.
                </p>
                <p>
                  <Link to="/store" className="btn btn--primary">
                    Find Your Ritual
                  </Link>
                </p>
              </div>
              <div className="values-section__image">
                {valuesData?.commitmentImage ? (
                  <GatsbyImage
                    image={getImage(valuesData.commitmentImage)}
                    alt={valuesData.commitmentImage.title || "Our commitment to values and quality"}
                    className="values-section__img"
                  />
                ) : null}
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ValuesPage;
