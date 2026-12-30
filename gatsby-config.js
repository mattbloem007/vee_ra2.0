require("dotenv").config();

module.exports = {
  siteMetadata: {
    title: `Vee/Ra Botanical Blends`,
    shortName: `Vee/Ra`,
    description: `Premium ceremonial cacao blends and herbal coffee alternatives crafted in South Africa for wellness, ritual, and inner harmony.`,
    author: `Matthew Gabriel`,
    siteUrl: "https://www.veera.co.za",
    siteLanguage: `en`,
    logo: `/logo.png`,
    ogImage: `/og-image.png`,
    instagram: `https://instagram.com/veera_cacao`,
    email: `info@veera.co.za`,
    getform_url: "https://getform.io/f/7a6695a7-c8e3-442c-bc2f-d46d3b9a535e",
  },

  mapping: {
    "MarkdownRemark.frontmatter.author": `AuthorsJson.name`,
  },

  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-netlify`,
    {
      resolve: `gatsby-source-open-exchange-rates`,
      options: {
        appId: process.env.OPEN_EXCHANGE_RATES_APP_ID,
        base: "ZAR"
      }
    },
    {
      resolve: "gatsby-source-shopify",
      options: {
        password: process.env.GATSBY_SHOPIFY_APP_PASSWORD,
        storeUrl: process.env.GATSBY_MYSHOPIFY_URL,
      //  salesChannel: process.env.SHOPIFY_APP_ID, // Optional but recommended
      },
    },
    {
      resolve: `gatsby-source-contentful`,
      options: {
        spaceId: process.env.CONTENTFUL_SPACE_ID || '',
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
        host: process.env.CONTENTFUL_HOST
      },
    },
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `fonts`,
        path: `${__dirname}/src/assets/fonts/`,
      },
    },
    // {
    //   resolve: `gatsby-plugin-google-fonts`,
    //   options: {
    //       fonts: [
    //         `Montserrat ital`,
    //         `sans-serif\:300`, `300i`, `400`, `400i`, `500`, `600`, `700`, `900`
    //       ],
    //         fonts: [
    //           `Mulish`,
    //           `sans-serif\:300`, `400`, `500`, `600`, `700`
    //         ],
    //         display: 'swap',
    //       },
    //     },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Vee/Ra Botanical Blends`,
        short_name: `Vee/Ra`,
        description: `Premium ceremonial cacao blends and herbal coffee alternatives for wellness, ritual, and inner harmony.`,
        lang: `en`,
        start_url: `/`,
        background_color: `#14120f`,
        theme_color: `#A78035`,
        display: `standalone`,
        icon: `src/data/images/Final-Logo-PNGs/Gold/Ra-Logo-28.png`, // This path is relative to the root of the site.
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        excludes: [`/cart*`, `/confirmation*`, `/404*`, `/dev-404-page*`],
        createLinkInHead: true,
      },
    },
    // {
    //     resolve: "gatsby-plugin-anchor-links",
    //     options: {
    //       offset: -100
    //     }
    // },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 1920
            },
          },
        ],
      },
    },
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sass`,
    `gatsby-transformer-json`,
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
  ],
}