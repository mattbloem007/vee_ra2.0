import React from 'react';
import { graphql, Link } from "gatsby";
import { GatsbyImage } from 'gatsby-plugin-image';
import Layout from "../components/layout";
import SEO from '../components/seo';
import {
  buildBlogPostingSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  richTextToPlain,
  truncate,
} from "../utils/schemaBuilders"
import { slugify } from "../utils/utilityFunctions"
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
        <div className="blog-image">
          <GatsbyImage image={node.data.target.gatsbyImageData} alt={node.data.target.title || "Vee/Ra botanical blend image"} />
        </div>
      );
    },
  },
};

const BlogDetails = ({ data, pageContext }) => {
  const post = data.contentfulBlogPost;
  const siteUrl = data.site.siteMetadata.siteUrl.replace(/\/$/, "")
  const siteName = data.site.siteMetadata.title
  const postSlug = slugify(post.slug)
  const postPath = `/news/${postSlug}/`
  const postUrl = `${siteUrl}${postPath}`
  const plainExcerpt = truncate(richTextToPlain(post.excerpt?.raw), 160)
  const seoImage = post.image?.file?.url
    ? `https:${post.image.file.url}`
    : post.image?.gatsbyImageData?.images?.fallback?.src

  const blogPostingSchema = buildBlogPostingSchema({
    post,
    siteUrl,
    siteName,
    logoUrl: `${siteUrl}/logo.png`,
    url: postUrl,
  })

  const faqSchema = buildFaqSchema(post.faqs)

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "News", url: "/news/" },
      { name: post.title, url: postPath },
    ],
    siteUrl
  )

  const schemas = [
    blogPostingSchema,
    faqSchema,
    breadcrumbSchema,
  ].filter(Boolean) // removes nulls safely

  return (
    <Layout>
      <SEO
        title={post.title}
        description={plainExcerpt}
        image={seoImage}
        canonical={postUrl}
        article
        publishedTime={post.datePublished || post.createdAt}
        modifiedTime={post.dateModified || post.datePublished || post.createdAt}
        authorName={post.author?.name}
        section={post.category?.category}
        structuredData={schemas}
      />
      <article className="blog-post">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link to="/" className="breadcrumb__link">Home</Link>
            <span className="breadcrumb__separator">/</span>
            <Link to="/news" className="breadcrumb__link">News</Link>
            <span className="breadcrumb__separator">/</span>
            <span className="breadcrumb__current">{post.title}</span>
          </nav>

          <div className="blog-content">
            {/* Featured Image */}
            {post.image && (
              <div className="blog-image">
                <GatsbyImage
                  image={post.image.gatsbyImageData}
                  alt={post.title}
                  className="blog-image__main"
                />
              </div>
            )}

            {/* Post Header */}
            <header className="blog-header">
              <h1 className="blog-title">{post.title}</h1>
              {post.createdAt && (
                <time className="blog-date">
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              )}
            </header>

            {/* Post Content */}
            <div className="blog-body">
              {post.body && (
                <div className="blog-content__text">
                  {documentToReactComponents(JSON.parse(post.body.raw), options)}
                </div>
              )}
            </div>

            {post.faqs && post.faqs.length > 0 && (
            <section>
              <h2>Frequently Asked Questions</h2>
              {post.faqs.map((faq, index) => (
                <div key={index}>
                  <h3>{faq.question}</h3>
                  <p>
                    {documentToReactComponents(JSON.parse(faq.answer.raw), options)}
                  </p>
                </div>
              ))}
            </section>
          )}

            {/* category */}
            {/*post.category && post.category.length > 0 && (
              <div className="blog-tags">
                <span className="blog-tags">category:</span>
                <div className="blog-tags__list">
                  {post.category.map((tag, index) => (
                    <Link key={index} to={`/tag/${tag}`} className="blog-tag">
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )*/}
          </div>
        </div>
      </article>
    </Layout>
  );
};

export const query = graphql`
query blogDetailsQuery ($slug: String!) {
    site {
      siteMetadata {
        title
        siteUrl
      }
    }
    contentfulBlogPost (slug: { eq: $slug }) {
      title
      excerpt {
        raw
      }
      datePublished
      dateModified
      slug
      createdAt
      image {
        file {
          url
        }
        gatsbyImageData
        title
      }
      category {
        category
      }
      body {
        raw
      }
      faqs {
        question
        answer {
          raw
        }
      }
      author {
        name
        bio
      }
    }
  }
`;

export default BlogDetails;
