import React from 'react';
import { useStaticQuery, graphql, Link } from 'gatsby';
import { GatsbyImage } from "gatsby-plugin-image";
import { slugify, formatPrice } from '../../utils/utilityFunctions';
import { getProductCopy, splitProductTitle } from '../../data/productCopy';

const ProductsHome = () => {
  const data = useStaticQuery(graphql`
    query ProductsHomeQuery {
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

  // Filter for Botanical Blends (Premix Blends) only
  const botanicalBlends = products.filter(({ node }) => {
    const title = node.title.toLowerCase();
    const isSignatureBlend = ['pure cacao', 'mood magick', 'moon mylk', 'ritual roots', 'classic cacao']
      .some(productName => title.includes(productName) || (node.handle || '').includes(slugify(productName)));
    const hasBlendTag = node.tags && node.tags.some(tag =>
      tag.toLowerCase().includes('blend')
    );

    return isSignatureBlend || hasBlendTag;
  });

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

  // Sort and limit to 3 products for home page display
  const displayProducts = sortProducts(botanicalBlends).slice(0, 3);

  const formatPriceRange = (price) => {
    if (price.maxVariantPrice.amount === price.minVariantPrice.amount) {
      return formatPrice(price.maxVariantPrice.amount);
    } else {
      return `${formatPrice(price.minVariantPrice.amount)} - ${formatPrice(price.maxVariantPrice.amount)}`;
    }
  };

  return (
    <section className="products">
      <div className="container">
        <div className="products__header">
          <h2 className="products__title">Botanical Blends</h2>
          <p className="products__subtitle">
            Real cacao drinks and plant allies, slowly blended by hand in Cape Town
          </p>
        </div>
        <div className="products__grid">
          {displayProducts.map(({ node }) => {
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
                    <div className="product-card__price">{formatPriceRange(node.priceRangeV2)}</div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
        <div className="products__cta">
          <Link to="/store" className="products__link">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsHome;
