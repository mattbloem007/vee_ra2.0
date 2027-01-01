import React from 'react';
import { graphql, Link, navigate } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import Layout from "../components/layout";
import SEO from "../components/seo";
import { buildBreadcrumbSchema, richTextToPlain, truncate, absoluteUrl } from "../utils/schemaBuilders";
import { slugify } from "../utils/utilityFunctions";
import { getProductCopy } from "../data/productCopy";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS, MARKS } from "@contentful/rich-text-types";

const Bold = ({ children }) => <strong>{children}</strong>;
const Text = ({ children }) => <p>{children}</p>;

const options = {
  renderMark: {
    [MARKS.BOLD]: text => <Bold>{text}</Bold>,
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node, children) => <Text>{children}</Text>,
    [BLOCKS.EMBEDDED_ASSET]: node => {
      return (
        <div className="project-image">
          <GatsbyImage image={node.data.target.gatsbyImageData} alt={node.data.target.title || "Vee/Ra botanical blend image"} />
        </div>
      );
    },
  },
};

const ProjectDetails = ({ data }) => {
  const project = data.contentfulProjects;
  const siteUrl = data.site.siteMetadata.siteUrl.replace(/\/$/, "");
  const siteName = data.site.siteMetadata.title;
  const projectPath = `/project/${slugify(project.name)}/`;
  const projectUrl = absoluteUrl(projectPath, siteUrl);
  const seoTitle = project.title || project.name;
  const copy = getProductCopy(project.projectId) || getProductCopy(project.name) || getProductCopy(project.title);
  const plainBody = truncate(richTextToPlain(project.body?.raw), 160);
  const seoDescription = copy?.shortDescription || (plainBody && plainBody.length > 20
    ? plainBody
    : `${seoTitle} by Vee/Ra Botanical Blends – real cacao drinks and botanical blends, slowly crafted in Cape Town.`);
  const seoImage = project.featuredImage?.gatsbyImageData?.images?.fallback?.src;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${projectUrl}#webpage`,
      url: projectUrl,
      name: seoTitle,
      description: seoDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      image: absoluteUrl(seoImage, siteUrl),
    },
    buildBreadcrumbSchema(
      [
        { name: "Home", url: "/" },
        { name: "Store", url: "/store/" },
        { name: seoTitle, url: projectPath },
      ],
      siteUrl
    ),
  ].filter(Boolean);

  const handleBuyNow = () => {
    if (project.title === "Moon Mylk") {
      navigate("/store/moon-mylk/");
    } else if (project.title === "Mood Magick") {
      navigate("/store/mood-magick/");
    } else if (project.title === "Ritual Roots") {
      navigate("/store/ritual-roots/");
    }
  };

  return (
    <Layout>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        structuredData={schemas}
      />
      <div className="project-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link to="/" className="breadcrumb__link">Home</Link>
            <span className="breadcrumb__separator">/</span>
            <Link to="/store" className="breadcrumb__link">Store</Link>
            <span className="breadcrumb__separator">/</span>
            <span className="breadcrumb__current">{project.title}</span>
          </nav>

          <div className="project-content">
            {/* Project Header */}
            <header className="project-header">
              <h1 className="project-title">{project.title}</h1>

            </header>

            {/* Project Image */}
            {project.featuredImage && (
              <div className="project-image">
                <GatsbyImage
                  image={project.featuredImage.gatsbyImageData}
                  alt={project.title}
                  className="project-image__main"
                />
              </div>
            )}

            {/* Project Description */}
            {/*project.description && (
              <div className="project-description">
                <h2>About this project</h2>
                <div className="project-description__content">
                  {documentToReactComponents(JSON.parse(project.description.raw), options)}
                </div>
              </div>
            )*/}

            {/* Project Details */}
            {copy ? (
              <>
                <div className="project-details">
                  <h2>About this blend</h2>
                  <div className="project-details__content">
                    <p>{copy.shortDescription}</p>
                    {copy.atAGlance && copy.atAGlance.length > 0 && (
                      <>
                        <h3>At a glance</h3>
                        <ul>
                          {copy.atAGlance.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
                {copy.why && (
                  <div className="project-details">
                    <h2>{copy.why.title}</h2>
                    <div className="project-details__content">
                      <p>{copy.why.intro}</p>
                      <ul>
                        {copy.why.points.map((point, index) => (
                          <li key={index}>
                            <strong>{point.heading}</strong> {point.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {copy.story && (
                  <div className="project-details">
                    <h2>{copy.storyTitle || 'Our story'}</h2>
                    <div className="project-details__content">
                      <p>{copy.story}</p>
                    </div>
                  </div>
                )}
                {copy.howTo && copy.howTo.length > 0 && (
                  <div className="project-details">
                    <h2>{copy.howToTitle || 'How to make it'}</h2>
                    <div className="project-details__content">
                      <ol>
                        {copy.howTo.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </>
            ) : project.body && (
              <div className="project-details">
                <h2>Project details</h2>
                <div className="project-details__content">
                  {documentToReactComponents(JSON.parse(project.body.raw), options)}
                </div>
              </div>
            )}

            {/* Call to Action */}
            <div className="project-cta">
              <button onClick={handleBuyNow} className="btn btn--primary">
                Shop This Blend
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};


export const query = graphql `
query ProjectQuery($name: String!) {
  site {
    siteMetadata {
      title
      siteUrl
    }
  }
  contentfulProjects (name: { eq: $name } ) {
            id
            name
            title
            featuredImage {
              gatsbyImageData
              title
            }
            body {
              raw
            }
            category
            projectId
            featuredImage {
            fixed: gatsbyImageData(layout: FIXED, width: 374, height: 374)
        }
  }
}
`

export default ProjectDetails;
