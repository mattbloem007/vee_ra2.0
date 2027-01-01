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
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Real Cacao Drinks, Slowly Crafted in Cape Town | Vee/Ra Botanical Blends",
      description:
        "Real cacao drinks and botanical blends, slowly crafted by hand in Cape Town. Minimally processed cacao and plant allies, no refined sugar or milk powder.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE_URL}/#products`,
      name: "Real Cacao Drinks & Botanical Blends",
      description:
        "Real cacao drinks, a golden turmeric latte and a grounding coffee alternative, slowly crafted in Cape Town.",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Product",
            name: "Mood Magick",
            description:
              "Real cacao blended with plant allies for mornings that feel clear and unhurried.",
            url: `${SITE_URL}/store/mood-magick/`,
            category: "Real Cacao Drink",
            brand: { "@type": "Brand", name: "Vee/Ra Botanical Blends" },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Product",
            name: "Moon Mylk",
            description:
              "A warming turmeric blend to help you soften into rest.",
            url: `${SITE_URL}/store/moon-mylk/`,
            category: "Golden Turmeric Latte",
            brand: { "@type": "Brand", name: "Vee/Ra Botanical Blends" },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Product",
            name: "Ritual Roots",
            description:
              "Roasted roots and plant allies for the richness of coffee, without the jitters.",
            url: `${SITE_URL}/store/ritual-roots/`,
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
        title="Real Cacao Drinks, Slowly Crafted in Cape Town"
        description="Real cacao drinks and botanical blends made by hand in Cape Town. Minimally processed cacao and plant allies, no refined sugar or milk powder. Find your ritual."
        keywords="real cacao, real hot chocolate, cacao drinks, cacao elixir, golden turmeric latte, coffee alternative, caffeine free, botanical blends, Cape Town, South Africa"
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
