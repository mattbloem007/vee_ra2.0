import React from "react";
import Layout from "../components/layout";
import SEO from "../components/seo";
import Products from "../components/modern/products";

const SITE_URL = "https://www.veera.co.za";

const STORE_ITEMS = [
  {
    name: "Mood Magick",
    description:
      "Real cacao blended with plant allies for mornings that feel clear and unhurried.",
    category: "Cacao Elixir",
    url: `${SITE_URL}/store/mood-magick/`,
  },
  {
    name: "Moon Mylk",
    description:
      "A warming golden blend of turmeric, Ceylon cinnamon and cacao butter for calm evenings.",
    category: "Golden Turmeric Latte",
    url: `${SITE_URL}/store/moon-mylk/`,
  },
  {
    name: "Ritual Roots",
    description:
      "Roasted roots and plant allies for the richness of coffee, without the jitters.",
    category: "Coffee Alternative",
    url: `${SITE_URL}/store/ritual-roots/`,
  },
  {
    name: "Cacao Cleanse",
    description:
      "A self-guided seasonal reset ritual delivered by email, with cacao at the centre.",
    category: "Guided Ritual",
    url: `${SITE_URL}/store/cacao-cleanse/`,
  },
];

const StorePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Vee/Ra Store",
    "description":
      "Shop Vee/Ra real cacao drinks, a golden turmeric latte and a grounding coffee alternative, slowly crafted by hand in Cape Town.",
    "url": `${SITE_URL}/store/`,
    "email": "info@veera.co.za",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Cottage 4, Winford Farm, 226 Red Hill Road",
      "addressLocality": "Cape Point",
      "postalCode": "7975",
      "addressRegion": "Western Cape",
      "addressCountry": "ZA"
    },
    "openingHours": "Mo-Fr 09:00-17:00",
    "currenciesAccepted": "ZAR",
    "paymentAccepted": "Credit Card, Bank Transfer",
    "priceRange": "$$",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Real Cacao Drinks & Botanical Blends",
      "description":
        "Real cacao drinks, a golden turmeric latte and a grounding coffee alternative, slowly crafted in Cape Town.",
      "itemListElement": STORE_ITEMS.map((item) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": item.name,
          "description": item.description,
          "category": item.category,
          "brand": {
            "@type": "Brand",
            "name": "Vee/Ra Botanical Blends"
          },
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "priceCurrency": "ZAR",
            "url": item.url
          }
        }
      }))
    },
    "sameAs": [
      "https://instagram.com/veera_cacao"
    ]
  };

  return (
    <Layout>
      <SEO
        title="Real Cacao Store – Cacao Drinks & Coffee Alternatives"
        description="Shop real cacao drinks, a golden turmeric latte and a grounding coffee alternative, slowly crafted by hand in Cape Town. No added refined sugar, no milk powder."
        keywords="real cacao store, real hot chocolate, cacao elixir, golden turmeric latte, coffee alternative, caffeine free drink, botanical blends, Cape Town, South Africa"
        structuredData={structuredData}
      />

      <div className="store-page">
        <div className="container">
          <div className="store-header">
            <h1>Find Your Ritual</h1>
            <p className="store-subtitle">
              Real cacao drinks and botanical blends, slowly crafted by hand in Cape Town.
              <br/>Minimally processed cacao and plant allies. No added refined sugar, no milk powder.
              <br />
              <br/>
              Mix, match, and make it yours – combine any three of our blends for unique flavour twists!
            </p>
          </div>

          <Products />

          <div className="store-info">
            <div className="cacao-info">
              <h2>About Our Cacao</h2>
              <p>
                Our cacao comes from Cameroon and Tanzania, selected through trusted
                partners who share our standards for quality and fair treatment. We use
                organic ingredients where possible, and we're working on a path towards
                buying directly from the farms themselves.
              </p>
            </div>

            <div className="coffee-alternative-info">
              <h2>About Our Coffee Alternatives</h2>
              <p>
                For those sensitive to caffeine or looking for a coffee alternative,
                our Ritual Roots blend offers rich, roasted flavours without the
                jitters. A grounding cup for slow mornings and afternoon pauses.
              </p>
            </div>

            <div className="shipping-info">
              <h2>Shipping & Returns</h2>
              <p>
                We ship within South Africa. Free collection is available in Noordhoek
                – simply select this option at checkout.
                <br />
                For returns, please contact us on info@veera.co.za
              </p>
            </div>

            <div className="quality-assurance">
              <h2>Quality Assurance</h2>
              <p>
                All our products are blended by hand in small batches in Cape Town using
                organic ingredients where possible. We choose short, honest ingredient
                lists and take care with every step, from sourcing to packing.
              </p>
            </div>

            <div className="local-business-info">
              <h2>Proudly South African</h2>
              <p>
                Vee/Ra is a South African business, and we support other local South
                African businesses and suppliers wherever possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StorePage;
