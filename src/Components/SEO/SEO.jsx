
import { Helmet } from "react-helmet-async";

import {
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_IMAGE,
  getCanonicalUrl,
} from "../../utils/seoConfig";

const SEO = ({
  title,
  description,
  canonical = "/",
  image = DEFAULT_IMAGE,
  noIndex = false,
}) => {
  const pageTitle = title
    ? `${title} | ${SITE_NAME}`
    : DEFAULT_TITLE;

  const pageDescription =
    description || DEFAULT_DESCRIPTION;

  const canonicalUrl = getCanonicalUrl(canonical);

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={pageDescription}
      />

      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow"
        }
      />

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta
        property="og:description"
        content={pageDescription}
      />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />

      {/* Twitter Cards */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta name="twitter:title" content={pageTitle} />

      <meta
        name="twitter:description"
        content={pageDescription}
      />

      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO