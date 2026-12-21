import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  image?: string;
}

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = "GORA Ethiopia, Ethiopia travel, tours, african safari, Ethiopian travel experiences", 
  url = "https://goraethiopia.com",
  image = "https://goraethiopia.com/gora-logo.png"
}) => {
  // Automatically appends your brand name to the end of every page title
  const siteTitle = title.includes('GORA') ? title : `${title} | GORA Ethiopia`;
  const canonicalUrl = typeof window !== 'undefined'
    ? `${url.replace(/\/$/, '')}${window.location.pathname === '/' ? '/' : window.location.pathname}`
    : url;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{siteTitle}</title>
      <link rel="canonical" href={canonicalUrl} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

