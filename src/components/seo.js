/**
 * SEO Component
 * Handles meta tags, Open Graph, Twitter Cards, canonical URLs,
 * and supports multiple structured data schemas (JSON-LD)
 */

import React from "react"
import PropTypes from "prop-types"
import { Helmet } from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"
import { useLocation } from "@reach/router"

const normalizePath = (pathname = "/") => {
  if (!pathname || pathname === "/") return "/"
  // Keep file paths (e.g. /404.html) as-is
  if (/\.[a-z0-9]+$/i.test(pathname)) return pathname
  return pathname.endsWith("/") ? pathname : `${pathname}/`
}

const absoluteUrl = (url, siteUrl) => {
  if (!url) return undefined
  if (/^https?:\/\//i.test(url)) return url
  if (url.startsWith("//")) return `https:${url}`
  return `${siteUrl.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`
}

const normalizeCanonical = (url) => {
  try {
    const parsed = new URL(url)
    parsed.pathname = normalizePath(parsed.pathname)
    parsed.hash = ""
    return parsed.toString()
  } catch (e) {
    return url
  }
}

function SEO({
  title,
  description,
  lang = "en",
  meta = [],
  image = null,
  article = false,
  canonical = null,
  keywords = null,
  structuredData = null,
  noindex = false,
  publishedTime = null,
  modifiedTime = null,
  authorName = null,
  section = null,
  tags = null,
}) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            siteUrl
            ogImage
            instagram
            email
          }
        }
      }
    `
  )

  let pathname = "/"
  try {
    const location = useLocation()
    if (location && location.pathname) pathname = location.pathname
  } catch (e) {
    pathname = "/"
  }

  const {
    title: siteTitle,
    description: siteDescription,
    author,
    siteUrl,
    ogImage,
    instagram,
    email,
  } = site.siteMetadata

  const metaDescription = description || siteDescription

  const resolvedImage = image || ogImage
  const metaImage = resolvedImage ? absoluteUrl(resolvedImage, siteUrl) : null
  const isDefaultImage = !image || resolvedImage === ogImage

  const canonicalUrl = normalizeCanonical(
    canonical || `${siteUrl.replace(/\/$/, "")}${normalizePath(pathname)}`
  )

  const logoUrl = absoluteUrl("/logo.png", siteUrl)

  /**
   * Default Organization schema
   * Always included unless the page provides its own Organization schema
   */
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteTitle,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
      width: 512,
      height: 512,
    },
    image: logoUrl,
    description: siteDescription,
    email: email || undefined,
    founder: {
      "@type": "Person",
      name: "Matthew Gabriel",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cottage 4, Winford Farm, 226 Red Hill Road",
      addressLocality: "Cape Point",
      postalCode: "7975",
      addressRegion: "Western Cape",
      addressCountry: "ZA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: email || undefined,
      areaServed: "ZA",
      availableLanguage: ["en"],
    },
    sameAs: instagram ? [instagram] : [],
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: siteTitle,
    description: siteDescription,
    inLanguage: "en",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  }

  /**
   * Normalize structured data into an array
   * Allows multiple schemas on a single page
   */
  const schemaArray = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : []

  const hasOrganizationSchema = schemaArray.some(
    (schema) => schema && schema["@type"] === "Organization"
  )
  const hasWebsiteSchema = schemaArray.some(
    (schema) => schema && schema["@type"] === "WebSite"
  )

  const finalSchemas = [
    ...(hasOrganizationSchema ? [] : [organizationSchema]),
    ...(hasWebsiteSchema ? [] : [websiteSchema]),
    ...schemaArray,
  ].filter(Boolean)

  const finalTitle = title
    ? title.includes(siteTitle)
      ? title
      : `${title} | ${siteTitle}`
    : siteTitle

  return (
    <Helmet
      htmlAttributes={{ lang }}
      title={finalTitle}
      link={[
        {
          rel: "canonical",
          href: canonicalUrl,
        },
      ]}
      meta={[
        // Basic Meta
        {
          name: "description",
          content: metaDescription,
        },
        {
          name: "author",
          content: author,
        },
        {
          name: "robots",
          content: noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        {
          name: "googlebot",
          content: noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },

        // Optional keywords (legacy / non-Google)
        ...(keywords
          ? [
              {
                name: "keywords",
                content: keywords,
              },
            ]
          : []),

        // Open Graph
        {
          property: "og:title",
          content: finalTitle,
        },
        {
          property: "og:description",
          content: metaDescription,
        },
        {
          property: "og:type",
          content: article ? "article" : "website",
        },
        {
          property: "og:url",
          content: canonicalUrl,
        },
        {
          property: "og:site_name",
          content: siteTitle,
        },
        {
          property: "og:locale",
          content: "en_ZA",
        },
        ...(metaImage
          ? [
              {
                property: "og:image",
                content: metaImage,
              },
              {
                property: "og:image:alt",
                content: title || siteTitle,
              },
              ...(isDefaultImage
                ? [
                    {
                      property: "og:image:width",
                      content: "1200",
                    },
                    {
                      property: "og:image:height",
                      content: "630",
                    },
                  ]
                : []),
            ]
          : []),

        // Article metadata
        ...(article
          ? [
              ...(publishedTime
                ? [
                    {
                      property: "article:published_time",
                      content: publishedTime,
                    },
                  ]
                : []),
              ...(modifiedTime
                ? [
                    {
                      property: "article:modified_time",
                      content: modifiedTime,
                    },
                  ]
                : []),
              ...(authorName
                ? [{ property: "article:author", content: authorName }]
                : []),
              ...(section
                ? [{ property: "article:section", content: section }]
                : []),
              ...(tags && tags.length
                ? tags.map((tag) => ({
                    property: "article:tag",
                    content: tag,
                  }))
                : []),
            ]
          : []),

        // Twitter
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: finalTitle,
        },
        {
          name: "twitter:description",
          content: metaDescription,
        },
        ...(instagram
          ? [
              {
                name: "twitter:site",
                content: "@veera_cacao",
              },
              {
                name: "twitter:creator",
                content: "@veera_cacao",
              },
            ]
          : []),
        ...(metaImage
          ? [
              {
                name: "twitter:image",
                content: metaImage,
              },
              {
                name: "twitter:image:alt",
                content: title || siteTitle,
              },
            ]
          : []),

        // UI / PWA
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },
        {
          name: "theme-color",
          content: "#A78035",
        },
        {
          name: "apple-mobile-web-app-capable",
          content: "yes",
        },
        {
          name: "apple-mobile-web-app-title",
          content: siteTitle,
        },
      ].concat(meta)}
    >
      {/* Structured Data Schemas */}
      {finalSchemas.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
        >
          {JSON.stringify(schema).replace(/</g, "\\u003c")}
        </script>
      ))}
    </Helmet>
  )
}

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  image: PropTypes.string,
  article: PropTypes.bool,
  canonical: PropTypes.string,
  keywords: PropTypes.string,
  structuredData: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  noindex: PropTypes.bool,
  publishedTime: PropTypes.string,
  modifiedTime: PropTypes.string,
  authorName: PropTypes.string,
  section: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
}

export default SEO
