// Shared helpers for building JSON-LD structured data

// Convert a Contentful Rich Text "raw" string (or plain string) to plain text
export const richTextToPlain = (value) => {
  if (!value) return ""
  if (typeof value === "string") {
    // Rich text raw is JSON; if it parses, extract text; otherwise it's already plain text
    try {
      const parsed = JSON.parse(value)
      return richTextToPlain(parsed)
    } catch (e) {
      return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    }
  }
  if (Array.isArray(value)) {
    return value.map(richTextToPlain).filter(Boolean).join(" ")
  }
  if (typeof value === "object") {
    if (typeof value.value === "string") return value.value
    if (value.content) return richTextToPlain(value.content)
  }
  return ""
}

export const truncate = (text, max = 160) => {
  if (!text) return ""
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`
}

export const absoluteUrl = (url, siteUrl) => {
  if (!url) return undefined
  if (/^https?:\/\//i.test(url)) return url
  if (url.startsWith("//")) return `https:${url}`
  return `${siteUrl.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`
}

export const buildBreadcrumbSchema = (items, siteUrl) => {
  if (!items || items.length === 0) return null
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url, siteUrl),
    })),
  }
}

// BlogPosting schema builder
export const buildBlogPostingSchema = ({
  post,
  siteUrl,
  siteName,
  logoUrl,
  url,
}) => {
  if (!post) return null

  const postUrl = url || `${siteUrl}/news/${post.slug}`

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    url: postUrl,
    headline: post.title,
    description: truncate(
      post.excerpt ? richTextToPlain(post.excerpt.raw) : post.excerpt
    ),
    image: post.image?.file?.url
      ? absoluteUrl(post.image.file.url, siteUrl)
      : post.image?.gatsbyImageData?.images?.fallback?.src
      ? absoluteUrl(post.image.gatsbyImageData.images.fallback.src, siteUrl)
      : undefined,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          description: post.author.bio,
        }
      : {
          "@type": "Organization",
          name: siteName,
          url: siteUrl,
        },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
    datePublished: post.datePublished || post.createdAt,
    dateModified: post.dateModified || post.datePublished || post.createdAt,
    articleSection: post.category?.category || post.category?.title,
    inLanguage: "en",
  }
}

// FAQ schema builder
export const buildFaqSchema = (faqs) => {
  if (!faqs || faqs.length === 0) return null

  const questions = faqs
    .map((faq) => {
      const answer = richTextToPlain(faq.answer?.raw ?? faq.answer)
      if (!faq.question || !answer) return null
      return {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      }
    })
    .filter(Boolean)

  if (questions.length === 0) return null

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions,
  }
}

// Product schema builder
export const buildProductSchema = ({
  product,
  url,
  siteUrl,
  siteName,
  descriptionOverride,
}) => {
  if (!product) return null

  const variants = product.variants || []
  const prices = variants
    .map((v) => parseFloat(v.price))
    .filter((p) => !Number.isNaN(p))
  const lowPrice = prices.length ? Math.min(...prices) : undefined
  const highPrice = prices.length ? Math.max(...prices) : undefined
  const inStock = variants.some(
    (v) => v.inventoryQuantity === undefined || v.inventoryQuantity === null || v.inventoryQuantity > 0
  )

  const imageSrc =
    product.featuredImage?.gatsbyImageData?.images?.fallback?.src

  const description = descriptionOverride
    ? truncate(descriptionOverride, 300)
    : product.descriptionHtml
    ? truncate(product.descriptionHtml.replace(/<[^>]*>/g, " "), 300)
    : product.description || undefined

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description,
    url,
    image: absoluteUrl(imageSrc, siteUrl),
    sku: product.shopifyId || product.storefrontId || undefined,
    brand: {
      "@type": "Brand",
      name: siteName,
    },
    ...(lowPrice !== undefined && {
      offers: {
        "@type": lowPrice === highPrice ? "Offer" : "AggregateOffer",
        url,
        priceCurrency: "ZAR",
        ...(lowPrice === highPrice
          ? { price: lowPrice.toFixed(2) }
          : { lowPrice: lowPrice.toFixed(2), highPrice: highPrice.toFixed(2) }),
        availability: inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      },
    }),
  }
}
