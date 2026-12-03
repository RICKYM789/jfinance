const BASE_URL = 'https://jfinancebench.in';

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalUrl(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function updateFaqSchema(faqs) {
  const existing = document.getElementById('faq-jsonld');
  if (!faqs || faqs.length === 0) {
    if (existing) existing.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  let script = existing;
  if (!script) {
    script = document.createElement('script');
    script.id = 'faq-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export function updatePageSeo({ pathname, lang }) {
  const isTamil = lang === 'ta';
  document.documentElement.lang = isTamil ? 'ta' : 'en';

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonical = `${BASE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

  let title = isTamil
    ? 'இலவச கடன் வழிகாட்டுதல் மையம் தூத்துக்குடி | J Finance Bench'
    : 'Free Loan Guidance in Thoothukudi | J Finance Bench';
  let description = isTamil
    ? 'ஜே பைனான்ஸ் பெஞ்ச் — திரு. வி. கென்னடி மகேஷ் தலைமையில் தூத்துக்குடி மாவட்டத்தில் 100% இலவச நிதி ஆலோசனை மையம். வீடு, வாகனம், கல்வி மற்றும் தொழில் கடன்களுக்கு கட்டணமில்லா வழிகாட்டுதல்.'
    : 'J Finance Bench is a 100% free Financial Consulting Agency led by Mr. V. Kennady Mahesh in Thoothukudi. Unbiased guidance for Home, Vehicle, Education, and Business loans.';

  if (normalizedPath.startsWith('/loans')) {
    title = isTamil
      ? 'வீடு, வாகன, கல்வி & தொழில் கடன் வழிகாட்டுதல் | J Finance Bench'
      : 'Loan Portals & Document Checklists | J Finance Bench Thoothukudi';
    description = isTamil
      ? 'வீட்டுக் கடன், வாகனக் கடன், கல்விக் கடன் மற்றும் தொழில் கடன்களுக்கான தகுதி, தேவையான ஆவணங்கள் மற்றும் இலவச ஆலோசனை.'
      : 'Explore eligibility, document checklists, FAQs, and free guidance for Home, Vehicle, Education, and Business loans at J Finance Bench.';
  } else if (normalizedPath === '/emi-calculator') {
    title = isTamil
      ? 'EMI கால்குலேட்டர் & கடன் தகுதி கணிப்பான் | J Finance Bench'
      : 'EMI & Loan Eligibility Calculator | J Finance Bench';
    description = isTamil
      ? 'மாதாந்திர EMI, வட்டி மற்றும் உங்கள் வருமானத்திற்கேற்ற கடன் தகுதியை நொடிகளில் கணக்கிடுங்கள்.'
      : 'Calculate your monthly EMI, yearly repayment schedule, and responsible loan eligibility based on monthly income and existing obligations.';
  } else if (normalizedPath === '/about') {
    title = isTamil
      ? 'நிறுவனர் & ஜே பைனான்ஸ் பெஞ்ச் பற்றி - வி. கென்னடி மகேஷ் | J Finance Bench'
      : 'About Founder Mr. V. Kennady Mahesh & Service Model | J Finance Bench';
    description = isTamil
      ? '1998 முதல் சமூக மேம்பாட்டுப் பணிகள், JCRCS மூலம் 20,000+ குடும்பங்களுக்கு கடன் இணைப்புகள் மற்றும் ₹0 கட்டண சேவை முறை.'
      : 'Learn about Founder Mr. V. Kennady Mahesh (since 1998), JCRCS SHG/FIG/JLG credit linkages empowering 20,000+ families, and our 100% free consulting service model.';
  } else if (normalizedPath === '/contact') {
    title = isTamil
      ? 'தொடர்பு கொள்ள - கமானாயக்கன்பட்டி, தூத்துக்குடி | J Finance Bench'
      : 'Contact Office in Kamanayacken patti, Thoothukudi | J Finance Bench';
    description = isTamil
      ? 'கமானாயக்கன்பட்டி, தூத்துக்குடி மாவட்ட அலுவலக முகவரி, தொலைபேசி (+91 88705 33017) மற்றும் இலவச ஆலோசனைப் படிவம்.'
      : 'Visit J Finance Bench at 1/42, South Street, Kamanayacken patti, Thoothukudi District or call +91 88705 33017 for 100% free financial consulting.';
  }

  document.title = title;
  setCanonicalUrl(canonical);
  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
  setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', isTamil ? 'ta_IN' : 'en_IN');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
}
