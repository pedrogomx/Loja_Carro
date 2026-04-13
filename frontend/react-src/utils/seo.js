function setOrCreateMeta(selector, attributes) {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => {
      if (key !== "content") element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }
  if (attributes.content !== undefined) {
    element.setAttribute("content", attributes.content);
  }
}

export function applySeo({
  title,
  description,
  canonicalPath = "/",
  ogImage = "/images/placeholder.svg",
  jsonLd
}) {
  if (title) document.title = title;

  if (description) {
    setOrCreateMeta('meta[name="description"]', {
      name: "description",
      content: description
    });
    setOrCreateMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description
    });
    setOrCreateMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description
    });
  }

  if (title) {
    setOrCreateMeta('meta[property="og:title"]', {
      property: "og:title",
      content: title
    });
    setOrCreateMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: title
    });
  }

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${canonicalPath}`;

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);

  setOrCreateMeta('meta[property="og:type"]', {
    property: "og:type",
    content: "website"
  });
  setOrCreateMeta('meta[property="og:url"]', {
    property: "og:url",
    content: canonicalUrl
  });
  setOrCreateMeta('meta[property="og:image"]', {
    property: "og:image",
    content: ogImage.startsWith("http") ? ogImage : `${origin}${ogImage}`
  });
  setOrCreateMeta('meta[name="twitter:card"]', {
    name: "twitter:card",
    content: "summary_large_image"
  });

  const existing = document.querySelector('script[type="application/ld+json"][data-seo-jsonld="true"]');
  if (existing) existing.remove();

  if (jsonLd) {
    const script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-seo-jsonld", "true");
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}
