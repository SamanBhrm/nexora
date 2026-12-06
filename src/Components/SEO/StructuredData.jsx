import { Helmet } from "react-helmet-async";
import { SITE_URL, SITE_NAME } from "../../utils/seoConfig";

const StructuredData = ({ product }) => {
  const data = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        description: product.description || "",
        image: product.image ? [product.image] : [],
        sku: String(product.id),
        brand: {
          "@type": "Brand",
          name: product.brand || SITE_NAME,
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/product/${product.id}`,
          priceCurrency: "USD",
          price: String(product.price),
          availability:
            "https://schema.org/InStock",
          itemCondition:
            "https://schema.org/NewCondition",
        },
      }
    : {
        "@context": "https://schema.org",
        "@type": "OnlineStore",
        name: SITE_NAME,
        url: SITE_URL,
        description:
          "Discover the latest technology products at NEXORA.",
      };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(data)}
      </script>
    </Helmet>
  );
};

export default StructuredData