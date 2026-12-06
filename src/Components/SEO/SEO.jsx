
import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  canonical,
}) => {
  const siteName = "NEXORA";

  const pageTitle = title
    ? `${title} | ${siteName}`
    : siteName;

  const pageDescription =
    description ||
    "Discover the latest technology products at NEXORA. Explore laptops, smartphones, headphones and more.";

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={pageDescription}
      />

      <meta
        name="robots"
        content="index, follow"
      />

      {canonical && (
        <link
          rel="canonical"
          href={canonical}
        />
      )}

      {/* Open Graph */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />

      {canonical && (
        <meta property="og:url" content={canonical} />
      )}

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageTitle}
      />

      <meta
        name="twitter:description"
        content={pageDescription}
      />
    </Helmet>
  );
};

export default SEO;
