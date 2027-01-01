import React, { useEffect } from "react";
import Layout from "../components/layout";
import SEO from "../components/seo";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql, Link } from "gatsby";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS, MARKS } from "@contentful/rich-text-types";

const AboutPage = () => {
  const data = useStaticQuery(graphql`
    query AboutPageQuery {
      contentfulAbout {
        section1 {
          raw
        }
        section1image {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
        section2 {
          raw
        }
        section2image {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
        section3 {
          raw
        }
        section3image {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
        section4 {
          raw
        }
        section4image {
          gatsbyImageData(width: 600, height: 400, quality: 90)
          title
        }
        section5 {
          raw
        }
        section5image2 {
          gatsbyImageData(width: 300, height: 300, quality: 90)
          title
        }
      }
    }
  `);

  const aboutData = data?.contentfulAbout;

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const target = document.getElementById(window.location.hash.replace("#", ""));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
      }
    }
  }, []);

  // Rich text rendering options
  const richTextOptions = {
    renderMark: {
      [MARKS.BOLD]: text => <strong>{text}</strong>,
      [MARKS.ITALIC]: text => <em>{text}</em>,
    },
    renderNode: {
      [BLOCKS.PARAGRAPH]: (node, children) => <p>{children}</p>,
      [BLOCKS.HEADING_1]: (node, children) => <h1>{children}</h1>,
      [BLOCKS.HEADING_2]: (node, children) => <h2>{children}</h2>,
      [BLOCKS.HEADING_3]: (node, children) => <h3>{children}</h3>,
      [BLOCKS.HEADING_4]: (node, children) => <h4>{children}</h4>,
      [BLOCKS.HEADING_5]: (node, children) => <h5>{children}</h5>,
      [BLOCKS.HEADING_6]: (node, children) => <h6>{children}</h6>,
      [BLOCKS.UL_LIST]: (node, children) => <ul>{children}</ul>,
      [BLOCKS.OL_LIST]: (node, children) => <ol>{children}</ol>,
      [BLOCKS.LIST_ITEM]: (node, children) => <li>{children}</li>,
      [BLOCKS.QUOTE]: (node, children) => <blockquote>{children}</blockquote>,
      [BLOCKS.EMBEDDED_ASSET]: node => {
        return (
          <div className="embedded-asset">
            <GatsbyImage
              image={node.data.target.gatsbyImageData}
              alt={node.data.target.title || "Embedded content"}
            />
          </div>
        );
      },
    },
  };

  // Helper function to render rich text content
  const renderRichText = (content) => {
    if (!content || !content.raw) return null;
    try {
      return documentToReactComponents(JSON.parse(content.raw), richTextOptions);
    } catch (error) {
      console.error('Error rendering rich text:', error);
      return <p>Content loading...</p>;
    }
  };

  // Fallback content if Contentful data is not available
  const fallbackContent = {
    section1: {
      title: "Why Vee/Ra?",
      content: "Vee/Ra was born from a love of drinks that do more than taste good. We craft botanical blends that nourish the body and open the senses – drawing from ancient traditions, but made for modern lives. Our name holds the balance of masculine and feminine, reminding us that wellness is about harmony in all things."
    },
    section2: {
      title: "Our Story",
      content: "Before Vee/Ra, our lives unfolded in fast-moving worlds – computers, media, and finance – where productivity was believed to equal success. Each of us felt the call for something different: a slower, more intentional way of living that truly nourishes body, mind, and spirit. Cacao became our guide. Through cacao, we discovered not just a drink, but a daily ritual – a way of connecting with ourselves, each other, and the natural world."
    },
    section3: {
      title: "Cacao as Our Guide",
      content: "Cacao is more than just an ingredient—it's our teacher, our guide, and our connection to the wisdom of the plants."
    },
    section4: {
      title: "Where Vee/Ra Lives",
      content: "Nestled in the breathtaking Cape Point region of South Africa, our home is where the magic happens."
    },
    section5: {
      title: "Who We Are",
      content: "Meet the people behind Vee/Ra."
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Vee/Ra Botanical Blends",
    "description":
      "Real cacao drinks and botanical blends, slowly crafted by hand in Cape Town using minimally processed cacao and plant allies.",
    "url": "https://www.veera.co.za/",
    "@id": "https://www.veera.co.za/#organization",
    "logo": "https://www.veera.co.za/logo.png",
    "image": "https://www.veera.co.za/logo.png",
    "foundingDate": "2023",
    "founder": {
      "@type": "Person",
      "name": "Matthew Gabriel",
      "jobTitle": "Founder",
      "description":
        "Founder of Vee/Ra Botanical Blends, passionate about real cacao, plant allies and slow daily rituals.",
    },
    "mission":
      "Vee/Ra makes real cacao drinks and botanical blends to be enjoyed slowly, every day, as a ritual of returning to yourself.",
    "values": [
      "Sustainability",
      "Integrity",
      "Dignity",
      "Compassion",
    ],
    "sameAs": [
      "https://instagram.com/veera_cacao",
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Cottage 4, Winford Farm, 226 Red Hill Road",
      "addressLocality": "Cape Point",
      "postalCode": "7975",
      "addressRegion": "Western Cape",
      "addressCountry": "ZA",
    },
  };

  return (
    <Layout>
      <SEO
        title="About Us – Real Cacao, Slowly Crafted in Cape Town"
        description="Vee/Ra makes real cacao drinks and botanical blends to be enjoyed slowly, every day. Learn why real cacao matters and how we source our cacao from Cameroon and Tanzania."
        keywords="about Vee/Ra, real cacao, real hot chocolate, cacao sourced from Cameroon and Tanzania, ethically sourced cacao, botanical blends, Cape Town"
        structuredData={structuredData}
      />

      <div className="about-page">
        <div className="container">
          {/* Hero Section */}
          <div className="about-hero">
            <div className="about-hero__content">
              <h1 className="about-hero__title">WE ARE DEVOTED TO CACAO</h1>
              <p className="about-hero__subtitle">
                Real cacao drinks and botanical blends crafted with intention,<br />
                honouring ancient wisdom for modern daily rituals.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <section className="about-section about-section--section1">
            <div className="about-section__content">
              <div className="about-section__text">
                {aboutData?.section1 ? (
                  renderRichText(aboutData.section1)
                ) : (
                  <>
                    <h2>{fallbackContent.section1.title}</h2>
                    <p>{fallbackContent.section1.content}</p>
                  </>
                )}
              </div>
              <div className="about-section__image">
                {aboutData?.section1image ? (
                  <GatsbyImage
                    image={getImage(aboutData.section1image)}
                    alt={aboutData.section1image.title || "Section 1 image"}
                    className="about-section__img"
                  />
                ) : (
                  <div className="about-section__placeholder">
                    <p>Image loading...</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="about-section about-section--section2">
            <div className="about-section__content about-section__content--reversed">
              <div className="about-section__text">
                {aboutData?.section2 ? (
                  renderRichText(aboutData.section2)
                ) : (
                  <>
                    <h2>{fallbackContent.section2.title}</h2>
                    <p>{fallbackContent.section2.content}</p>
                  </>
                )}
              </div>
              <div className="about-section__image">
                {aboutData?.section2image ? (
                  <GatsbyImage
                    image={getImage(aboutData.section2image)}
                    alt={aboutData.section2image.title || "Section 2 image"}
                    className="about-section__img"
                  />
                ) : (
                  <div className="about-section__placeholder">
                    <p>Image loading...</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="about-section about-section--section3">
            <div className="about-section__content">
              <div className="about-section__text">
                {aboutData?.section3 ? (
                  renderRichText(aboutData.section3)
                ) : (
                  <>
                    <h2>{fallbackContent.section3.title}</h2>
                    <p>{fallbackContent.section3.content}</p>
                  </>
                )}
              </div>
              <div className="about-section__image">
                {aboutData?.section3image ? (
                  <GatsbyImage
                    image={getImage(aboutData.section3image)}
                    alt={aboutData.section3image.title || "Section 3 image"}
                    className="about-section__img"
                  />
                ) : (
                  <div className="about-section__placeholder">
                    <p>Image loading...</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Ethically Sourced Cacao */}
          <section id="ethically-sourced-cacao" className="about-section about-section--sourcing">
            <div className="about-section__content about-section__content--text-only">
              <div className="about-section__text">
                <h1>Ethically Sourced Cacao</h1>
                <p>
                  Our cacao is grown in Cameroon and Tanzania by farmers who know their trees
                  season by season. Today we buy through trusted South African partners who
                  share our standards for quality and fair treatment. The Cameroon beans come
                  from a trusted farm Cooko in Ntui (
                  <a
                    href="https://www.cooko.co/more-about-our-cocoa"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    more about our cocoa
                  </a>
                  ). Our Tanzanian cacao is selected through trusted partners who share our
                  commitment to quality and fair treatment.
                </p>
                <p>
                  Our next step is a path to direct trade: buying from partner farms
                  ourselves, paying a fair price, and building long relationships rather than
                  one-off orders. We're looking for farms that grow cacao in ways that restore
                  the forest instead of exhausting it. When those partnerships are in place,
                  you'll meet the growers here by name.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="about-section about-section--section4">
            <div className="about-section__content about-section__content--reversed">
              <div className="about-section__text">
                {aboutData?.section4 ? (
                  renderRichText(aboutData.section4)
                ) : (
                  <>
                    <h2>{fallbackContent.section4.title}</h2>
                    <p>{fallbackContent.section4.content}</p>
                  </>
                )}
              </div>
              <div className="about-section__image">
                {aboutData?.section4image ? (
                  <GatsbyImage
                    image={getImage(aboutData.section4image)}
                    alt={aboutData.section4image.title || "Section 4 image"}
                    className="about-section__img"
                  />
                ) : (
                  <div className="about-section__placeholder">
                    <p>Image loading...</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section 5 - Team Members */}
          <section className="about-section about-section--section5">
            <div className="about-section__content">
              <div className="about-section__text">
                {aboutData?.section5 ? (
                  renderRichText(aboutData.section5)
                ) : (
                  <>
                    <h1>{fallbackContent.section5.title}</h1>
                    <p>{fallbackContent.section5.content}</p>
                  </>
                )}
              </div>
              <div className="about-section__team">
                {aboutData?.section5image2 ? (
                  <div className="team-members">
                    {Array.isArray(aboutData.section5image2) ? (
                      aboutData.section5image2.map((member, index) => (
                        <div key={index} className="team-member">
                          <GatsbyImage
                            image={getImage(member)}
                            alt={member.title || `Team member ${index + 1}`}
                            className="team-member__image"
                          />
                          <h5 className="team-member__name">{member.title || `Team Member ${index + 1}`}</h5>
                        </div>
                      ))
                    ) : (
                      <div className="team-member">
                        <GatsbyImage
                          image={getImage(aboutData.section5image2)}
                          alt={aboutData.section5image2.title || "Team member"}
                          className="team-member__image"
                        />
                        <h5 className="team-member__name">{aboutData.section5image2.title || "Team Member"}</h5>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="about-section__placeholder">
                    <p>Team photos loading...</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Values Section - Moved to dedicated page */}
          <section className="about-section about-section--values">
            <div className="values-cta">
              <p>Discover the full depth of our values and principles</p>
              <div className="values-cta__buttons">
                <Link to="/news/what-does-veera-mean/" className="btn btn--secondary">
                  What Does The Name Mean?
                </Link>
                <Link to="/values" className="btn btn--primary">
                  Explore Our Values
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
