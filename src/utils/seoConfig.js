
export const SITE_NAME = "NEXORA";

export const SITE_URL =
  "https://nexora-fdk49usta-saman-7b09.vercel.app";

export const DEFAULT_TITLE =
  "NEXORA | Shop Laptops, Smartphones & Tech";

export const DEFAULT_DESCRIPTION =
  "Discover laptops, smartphones, headphones and smartwatches at NEXORA. Explore the latest technology products.";

export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export const getCanonicalUrl = (path = "/") => {
  const normalizedPath = path.startsWith("/")
    ? path
    : `/${path}`;

  return new URL(normalizedPath, `${SITE_URL}/`).href;
};
