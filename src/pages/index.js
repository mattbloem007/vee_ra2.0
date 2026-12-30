import React from "react";
import Layout from "../components/layout";
import SEO from "../components/seo";
import Hero from "../components/modern/hero";
import About from "../components/modern/about";
import Products from "../components/modern/products-home";
import Process from "../components/modern/process";
import BlogSection from "../components/modern/blog";
import Contact from "../components/modern/contact";

const SITE_URL = "https://www.veera.co.za";

const IndexPage = () => {
  // Structured data for the homepage with cacao focus
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Vee/Ra Botanical Blends | Ceremonial Cacao & Coffee Alternatives",
      description:
        "Premium ceremonial cacao blends and coffee alternative herbal wellness products crafted in South Africa for health, longevity, and inner harmony.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE_URL}/#products`,
      name: "Cacao Blends & Wellness Products",
      description:
        "Premium ceremonial cacao blends and coffee alternative herbal wellness products",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Product",
            name: "Mood Magick Cacao Blend",
            description:
              "Energising ceremonial cacao blend with lion's mane, reishi and ashwagandha for emotional balance and mood enhancement.",
            url: `${SITE_URL}/store/`,
            category: "Ceremonial Cacao",
            brand: { "@type": "Brand", name: "Vee/Ra Botanical Blends" },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Product",
            name: "Moon Mylk Cacao Blend",
            description:
              "Relaxing lunar-inspired ceremonial cacao and turmeric latte blend for calming evening rituals and intuition.",
            url: `${SITE_URL}/store/`,
            category: "Ceremonial Cacao",
            brand: { "@type": "Brand", name: "Vee/Ra Botanical Blends" },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Product",
            name: "Ritual Roots Coffee Alternative",
            description:
              "Grounding herbal coffee alternative with roasted bitter flavours for caffeine and coffee sensitive people.",
            url: `${SITE_URL}/store/`,
            category: "Coffee Alternative",
            brand: { "@type": "Brand", name: "Vee/Ra Botanical Blends" },
          },
        },
      ],
    },
  ];

  return (
    <Layout>
      <SEO
        title="Ceremonial Cacao Blends & Coffee Alternatives"
        description="Discover premium ceremonial cacao blends, cacao ceremony rituals and natural coffee alternatives crafted in South Africa for health, longevity, and inner harmony."
        keywords="ceremonial cacao, ceremonial grade cacao, cacao ceremonies, cacao blend, cacao wellness, cacao ritual, sacred cacao, coffee alternative, herbal coffee substitute, caffeine free coffee, botanical wellness, South Africa"
        structuredData={structuredData}
      />
      <Hero />
      <About />
      <Products />
      <Process />
      <BlogSection />
      <Contact />
    </Layout>
  );
};

export default IndexPage;
