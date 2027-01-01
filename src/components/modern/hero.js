import React from 'react';
import { useStaticQuery, graphql, Link } from 'gatsby';
import { GatsbyImage } from "gatsby-plugin-image";

const HERO_COPY = {
  title: "Pure Cacao",
  description:
    "Minimally processed cacao and plant allies, ethically sourced and blended by hand in Cape Town. Just a daily cup that supports calm, steady energy.",
  cta: "Find Your Ritual",
  secondaryLabel: "Why real cacao?",
  secondaryTo: "/about/#why-real-cacao",
  trust: [
    "Blended in Cape Town",
    { label: "Ethically sourced cacao", to: "/about/#ethically-sourced-cacao" },
  ],
};

const Hero = () => {
  const data = useStaticQuery(graphql`
    query HeroQuery {
      contentfulHero {
        bgImage {
          gatsbyImageData(
            width: 500
            height: 400
            placeholder: BLURRED
            formats: [AUTO, WEBP]
            quality: 85
          )
        }
        logo {
          gatsbyImageData(
            width: 600
            height: 600
            placeholder: BLURRED
            formats: [AUTO, WEBP]
            quality: 90
          )
        }
      }
    }
  `);

  const heroData = data.contentfulHero || {};
  const logo = heroData.logo?.gatsbyImageData;
  const heroImage = heroData.bgImage?.gatsbyImageData;

  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            {HERO_COPY.title}
          </h1>
          <p className="hero__description">
            {HERO_COPY.description}
          </p>
          <div className="hero__actions">
            <div className="hero__cta">
              <Link to="/store" className="hero__cta__link">
                {HERO_COPY.cta}
              </Link>
            </div>
            <Link to={HERO_COPY.secondaryTo} className="hero__secondary-link">
              {HERO_COPY.secondaryLabel}
            </Link>
          </div>
          <ul className="hero__trust" aria-label="What makes Vee/Ra different">
            {HERO_COPY.trust.map((item) => {
              const label = typeof item === "string" ? item : item.label;
              const to = typeof item === "string" ? null : item.to;
              return (
                <li key={label}>
                  {to ? (
                    <Link to={to} className="hero__trust-link">
                      {label}
                    </Link>
                  ) : (
                    label
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero__logo-stamp">
          {logo && (
            <GatsbyImage
              image={logo}
              alt="Vee/Ra Botanical Blends logo"
              className="hero__logo-stamp__image"
              loading="eager"
            />
          )}
        </div>

        <div className="hero__visual">
          <div className="hero__image">
            {heroImage ? (
              <GatsbyImage
                image={heroImage}
                alt="Vee/Ra real cacao drinks and botanical blends, slowly crafted in Cape Town"
                className="hero__image__content"
                loading="eager"
              />
            ) : (
              <div className="hero__image-placeholder">
                <div className="hero__image-placeholder__content">
                  <span className="hero__image-placeholder__text">Photo Placeholder</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
