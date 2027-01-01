import React from 'react';
import { useStaticQuery, graphql, Link } from 'gatsby';
import { GatsbyImage } from "gatsby-plugin-image";
import { slugify, formatPrice } from '../../utils/utilityFunctions';
import { getProductCopy, splitProductTitle } from '../../data/productCopy';

const Products = () => {
  const data = useStaticQuery(graphql`
    query ProductsQuery {
      allShopifyProduct {
        edges {
          node {
            featuredImage {
              gatsbyImageData
            }
            description
            title
            handle
            priceRangeV2 {
              maxVariantPrice {
                amount
                currencyCode
              }
              minVariantPrice {
                amount
                currencyCode
              }
            }
            shopifyId
            tags
          }
        }
      }
    }
  `);

  const products = data.allShopifyProduct.edges;

  // Custom sorting function to order products as requested
  const sortProducts = (productList) => {
    const orderMap = {
      'pure cacao': 1,
      'mood magick': 2,
      'moon mylk': 3,
      'ritual roots': 4,
      'classic cacao': 5
    };

    return productList.sort((a, b) => {
      const titleA = `${a.node.title} ${a.node.handle || ''}`.toLowerCase();
      const titleB = `${b.node.title} ${b.node.handle || ''}`.toLowerCase();

      const getOrder = (title) => {
        for (const [key, value] of Object.entries(orderMap)) {
          if (title.includes(key)) return value;
        }
        return 999;
      };

      return getOrder(titleA) - getOrder(titleB);
    });
  };

  // Filter and sort Botanical Blends (Premix Blends)
  const premixBlends = sortProducts(products.filter(({ node }) => {
    const title = node.title.toLowerCase();
    const isSignatureBlend = ['pure cacao', 'mood magick', 'moon mylk', 'ritual roots', 'classic cacao']
      .some(productName => title.includes(productName) || (node.handle || '').includes(slugify(productName)));
    const hasBlendTag = node.tags && node.tags.some(tag =>
      tag.toLowerCase().includes('blend')
    );

    return isSignatureBlend || hasBlendTag;
  }));

  const remainingProducts = products.filter(({ node }) =>
    !premixBlends.some(({ node: blendNode }) => blendNode.shopifyId === node.shopifyId)
  );

  const ritualJourneys = remainingProducts.filter(({ node }) =>
    node.tags && node.tags.some(tag => {
      const normalized = tag.toLowerCase();
      return normalized.includes('journey') ||
        normalized.includes('nutritional') ||
        normalized.includes('wellness') ||
        normalized.includes('cleanse');
    })
  );

  const fallbackBlends = sortProducts(products.slice(0, 3));
  const fallbackJourneys = remainingProducts;

  const formatPriceRange = (price) => {
    if (price.maxVariantPrice.amount === price.minVariantPrice.amount) {
      return formatPrice(price.maxVariantPrice.amount);
    } else {
      return `${formatPrice(price.minVariantPrice.amount)} - ${formatPrice(price.maxVariantPrice.amount)}`;
    }
  };

  const renderCard = ({ node }) => {
    const copy = getProductCopy(node.handle) || getProductCopy(node.title);
    const fallback = splitProductTitle(node.title);
    const title = copy?.name || fallback.title;
    const subtitle = copy?.subtitle || fallback.subtitle;

    return (
      <div key={node.shopifyId} className="product-card">
        <Link to={`/store/${slugify(node.title)}`} className="product-card__link">
          <div className="product-card__image">
            <GatsbyImage
              image={node.featuredImage.gatsbyImageData}
              alt={`${title} by Vee/Ra Botanical Blends`}
              className="product-card__img"
            />
          </div>
          <div className="product-card__content">
            <h3 className="product-card__name">{title}</h3>
            {subtitle && (
              <p className="product-card__subtitle">{subtitle}</p>
            )}
            {copy?.shortDescription && (
              <p className="product-card__description">{copy.shortDescription}</p>
            )}
            <div className="product-card__price">{formatPriceRange(node.priceRangeV2)}</div>
          </div>
        </Link>
      </div>
    );
  };

  const journeys = ritualJourneys.length > 0 ? ritualJourneys : fallbackJourneys;

  return (
    <section className="products">
      <div className="container">
        {/* Premix Blends Collection */}
        <div className="products-collection">
          <div className="products-collection__header">
            <h2 className="products-collection__title">Botanical Blends</h2>
          </div>
          <div className="products__grid">
            {(premixBlends.length > 0 ? premixBlends : fallbackBlends).map(renderCard)}
          </div>
        </div>

        {/* Rituals & Journeys Collection */}
        {journeys.length > 0 && (
          <div className={`products-collection products-collection--nutritional-journeys ${journeys.length <= 2 ? 'products-collection--few-products' : ''}`}>
            <div className="products-collection__header">
              <h2 className="products-collection__title">Vee/Ra Rituals & Journeys</h2>
              <p className="products-collection__subtitle">
                Self-guided seasonal resets and ritual kits to support a slower rhythm
              </p>
            </div>
            <div className="products__grid">
              {journeys.map(renderCard)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
