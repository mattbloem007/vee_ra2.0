import React from 'react';
import { useStaticQuery, graphql, Link } from 'gatsby';
import { GatsbyImage } from "gatsby-plugin-image";

const About = () => {
  const data = useStaticQuery(graphql`
    query AboutSectionQuery {
      contentfulAboutHome {
        image {
          gatsbyImageData(
            width: 600
            placeholder: BLURRED
            formats: [AUTO, WEBP]
            quality: 75
          )
        }
      }
    }
  `);

  const image = data?.contentfulAboutHome?.image?.gatsbyImageData;

  return (
    <section className="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <h2 className="about__title">
              Real Cacao, Crafted with Intention
            </h2>
            <div className="about__text">
              <p>
                Our blends start with minimally processed cacao and carefully chosen plant
                allies. Each cup is made to support calm, steady energy and a slower rhythm,
                whatever your day holds.
              </p>
              <p>
                From our bright, steady Mood Magick cacao elixir to our calming Moon Mylk
                turmeric latte and grounding Ritual Roots coffee alternative, every blend is an
                invitation to pause, prepare something good, and enjoy it slowly.
              </p>
            </div>
            <div className="about__cta">
              <Link to="/about" className="about__link">
                Learn More
              </Link>
            </div>
          </div>
          <div className="about__image">
            {image ? (
              <GatsbyImage
                image={image}
                alt="Real cacao and plant allies crafted by Vee/Ra in Cape Town"
                loading="lazy"
                placeholder="blurred"
                formats={['auto', 'webp', 'avif']}
                quality={85}
              />
            ) : (
              <div className="about__image-placeholder">
                <p>Image loading...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
