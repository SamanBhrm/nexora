import SEO from "./SEO";

const ProductSEO = ({ product }) => {
  if (!product) return null;

  const title = `${product.title} - Buy Online`;

  const description =
    product.description ||
    `Discover ${product.title} at NEXORA. Explore product details and specifications.`;

  return (
    <SEO
      title={title}
      description={description}
      canonical={`/product/${product.id}`}
    />
  );
};

export default ProductSEO;