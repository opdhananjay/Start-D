import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Anjaya Systems';
const SITE_URL = 'https://anjayasystems.com';
const DEFAULT_IMAGE = '/og-image.svg';
const DEFAULT_IMAGE_ALT = 'Anjaya Systems - Custom Software Built Around Your Business';

const BASE_KEYWORDS = [
  'custom software development company',
  'SaaS development company',
  'CRM and ERP development',
  'web application development',
  'mobile app development',
  'business process automation',
  'API development and integrations',
  'software development India',
  'Anjaya Systems',
];

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  email: 'contact@anjayasystems.com',
  description:
    'Custom software development company helping businesses build SaaS products, CRM systems, web applications, and automation solutions.',
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  email: 'contact@anjayasystems.com',
  description:
    'Custom software development company helping startups and growing businesses build SaaS products, CRM systems, web applications, and automation solutions.',
  areaServed: ['India', 'Global'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressCountry: 'IN',
  },
  serviceType: [
    'Custom Software Development',
    'SaaS Development',
    'CRM and ERP Development',
    'Web Application Development',
    'Mobile App Development',
    'Business Process Automation',
    'API Development and Integrations',
  ],
};

const toAbsoluteUrl = (pathname) => {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalizedPath, SITE_URL).toString();
};

const Seo = ({
  title,
  description,
  pathname,
  keywords = [],
  ogType = 'website',
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  noIndex = false,
}) => {
  const canonicalUrl = toAbsoluteUrl(pathname);
  const absoluteImageUrl = image.startsWith('http') ? image : toAbsoluteUrl(image);
  const mergedKeywords = [...BASE_KEYWORDS, ...keywords];
  const fullTitle = `${title} | ${SITE_NAME}`;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: fullTitle,
    description,
    url: canonicalUrl,
  };

  const googleSearchConsoleVerification = import.meta.env.VITE_GSC_VERIFICATION;

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={mergedKeywords.join(', ')} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImageUrl} />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImageUrl} />

      {googleSearchConsoleVerification && (
        <meta name="google-site-verification" content={googleSearchConsoleVerification} />
      )}

      <script type="application/ld+json">{JSON.stringify(ORGANIZATION_SCHEMA)}</script>
      <script type="application/ld+json">{JSON.stringify(LOCAL_BUSINESS_SCHEMA)}</script>
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
    </Helmet>
  );
};

export default Seo;
