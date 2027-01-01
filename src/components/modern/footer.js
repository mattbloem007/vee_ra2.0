import React from 'react';
import { Link } from 'gatsby';
import { useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage } from "gatsby-plugin-image";
import { FaInstagram, FaEnvelope } from "react-icons/fa";
import { slugify } from '../../utils/utilityFunctions';
import SubscribeForm from './SubscribeForm';
import { getProductCopy } from '../../data/productCopy';

const Footer = () => {
  const data = useStaticQuery(graphql`
    query FooterQuery {
      contentfulFooter {
        logo {
          gatsbyImageData
        }
      }
      allShopifyProduct {
        edges {
          node {
            title
            shopifyId
            featuredImage {
              gatsbyImageData
            }
          }
        }
      }
    }
  `);

  const logo = data.contentfulFooter?.logo?.gatsbyImageData;
  const slogan = "Real cacao. Slowly crafted in Cape Town.";
  const products = data.allShopifyProduct.edges;
  console.log(products);
  return (
    <footer className="footer">
      <div className="container">
        <SubscribeForm />

        <div className="footer__content">
          <div className="footer__logo">
            {logo ? (
              <GatsbyImage image={logo} alt="Vee/Ra" />
            ) : (
              <h3 style={{ color: 'white', fontSize: '2rem', fontWeight: 'bold' }}>Vee/Ra</h3>
            )}
            <h6 className="footer__slogan">
              {slogan || " "}
            </h6>
          </div>
          
          <div className="footer__links">
            <div className="footer__section">
              <h4>Shop</h4>
              <Link to="/store">All Products</Link>
              {(() => {
                // Sort products into our signature order
                const order = ['pure cacao', 'mood magick', 'moon mylk', 'ritual roots', 'classic cacao'];
                const getOrder = (title) => {
                  const normalized = title.toLowerCase();
                  const index = order.findIndex((name) => normalized.includes(name));
                  return index === -1 ? 999 : index;
                };
                const sortedProducts = [...products].sort((a, b) =>
                  getOrder(a.node.title) - getOrder(b.node.title)
                );

                // Limit to 3 products after sorting
                const limitedProducts = sortedProducts.slice(0, 3);

                return limitedProducts.map(({ node }) => {
                  const copy = getProductCopy(node.title);
                  const fallbackTitle = node.title.indexOf("-") > 0
                    ? node.title.slice(0, node.title.indexOf("-")).trim()
                    : node.title;
                  return (
                    <Link key={node.shopifyId} to={`/store/${slugify(node.title)}`}>
                      {copy?.name || fallbackTitle}
                    </Link>
                  );
                });
              })()}
            </div>
            
            <div className="footer__section">
              <h4>About</h4>
              <Link to="/about">Our Story</Link>
              <Link to="/values">Our Values</Link>
              {/*<Link to="/about">Ingredients</Link>
              <Link to="/about">Process</Link>*/}
            </div>
            
            <div className="footer__section">
              <h4>Learn</h4>
              <Link to="/news">News & Articles</Link>
              <Link to="/brew-guides">Brew Guides</Link>
            </div>
            
            <div className="footer__section">
              <h4>Support</h4>
              <Link to="/contact">Contact</Link>
              {/*<Link to="/shipping">Shipping</Link>
              <Link to="/returns">Returns</Link>*/}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__social">
            <a href="https://instagram.com/veera_cacao" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram">
              <FaInstagram />
            </a>
            <a href="mailto:info@veera.co.za" aria-label="Send us an email">
              <FaEnvelope />
            </a>
          </div>
          
          <div className="footer__legal">
            <span>&copy; 2026 Vee/Ra. All Rights Reserved.</span>
            <br />
            <span>Cottage 4, Winford Farm, 226 Red Hill Road, Cape Point, 7975</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 