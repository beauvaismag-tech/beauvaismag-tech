export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  jsonLd?: any;
}

export const updateSEO = (data: SEOData) => {
  // Update title
  document.title = data.title;
  
  // Update meta description
  updateMetaTag('description', data.description);
  
  // Update keywords if provided
  if (data.keywords) {
    updateMetaTag('keywords', data.keywords);
  }
  
  // Update Open Graph tags
  updateMetaProperty('og:title', data.title);
  updateMetaProperty('og:description', data.description);
  updateMetaProperty('og:url', window.location.href);
  
  if (data.ogImage) {
    updateMetaProperty('og:image', data.ogImage);
  }
  
  // Update Twitter tags
  updateMetaProperty('twitter:title', data.title);
  updateMetaProperty('twitter:description', data.description);
  
  if (data.ogImage) {
    updateMetaProperty('twitter:image', data.ogImage);
  }
  
  // Update canonical URL
  updateCanonical(data.canonical || window.location.href);
  
  // Add JSON-LD if provided
  if (data.jsonLd) {
    addJsonLd(data.jsonLd);
  }
};

const updateMetaTag = (name: string, content: string) => {
  let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateMetaProperty = (property: string, content: string) => {
  let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateCanonical = (url: string) => {
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
};

const addJsonLd = (data: any) => {
  // Remove existing JSON-LD
  const existing = document.querySelector('script[type="application/ld+json"]');
  if (existing) {
    existing.remove();
  }
  
  // Add new JSON-LD
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
};

export const createWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Beauvais Magazine",
  "description": "Premium fashion, beauty, wellness, and lifestyle content",
  "url": import.meta.env.VITE_SITE_URL || "https://example.com",
  "publisher": {
    "@type": "Organization",
    "name": "Beauvais Magazine",
    "url": import.meta.env.VITE_SITE_URL || "https://example.com"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${import.meta.env.VITE_SITE_URL || "https://example.com"}/discover?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
});

export const createArticleSchema = (article: {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": article.title,
  "description": article.description,
  "author": {
    "@type": "Person",
    "name": article.author
  },
  "publisher": {
    "@type": "Organization",
    "name": "Beauvais Magazine",
    "url": import.meta.env.VITE_SITE_URL || "https://example.com"
  },
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "url": article.url,
  "image": article.image,
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": article.url
  }
});

export const createCategorySchema = (category: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": category.name,
  "description": category.description,
  "url": category.url,
  "isPartOf": {
    "@type": "WebSite",
    "name": "Beauvais Magazine",
    "url": import.meta.env.VITE_SITE_URL || "https://example.com"
  }
});