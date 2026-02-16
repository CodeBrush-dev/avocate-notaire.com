// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.avocate-notaire.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.avocate-notaire.com/","title_tag":"Avocate Israël, Notaire Israël | Maayan Abihssira","meta_description":"Avocate française Israël et notaire à Ashkelon. Services juridiques Israël en droit immobilier, droit de la famille, successions, actes et traductions notariées."},{"page_url":"https://www.avocate-notaire.com/nos-services","title_tag":"Services juridiques Israël, Avocate | Maayan Abihssira","meta_description":"Services juridiques Israël : droit immobilier, divorces, droit de la famille, litiges familiaux, procédures civiles, actes notariés, faillite, successions et droit français."},{"page_url":"https://www.avocate-notaire.com/qualifications","title_tag":"Avocat français Israël, Notaire | Maayan Abihssira","meta_description":"Avocate Israël et notaire expérimentée en droit immobilier, droit de la famille, faillite Israël et expertise en droit français Israël auprès des tribunaux israéliens."},{"page_url":"https://www.avocate-notaire.com/devis","title_tag":"Services juridiques Israël devis | Maayan Abihssira","meta_description":"Obtenez un devis pour vos services juridiques Israël : droit immobilier, divorces, succession Israël, actes notariés et expertises en droit français Israël à Ashkelon."},{"page_url":"https://www.avocate-notaire.com/articles","title_tag":"Succession Israël, Notaire Israël | Maayan Abihssira","meta_description":"Articles sur succession Israël, testament Israël, actes notariés et traductions notariées Israël, avec expertise en droit français Israël pour les tribunaux israéliens."},{"page_url":"https://www.avocate-notaire.com/témoignages","title_tag":"Avocate Israël, Litiges familiaux | Maayan Abihssira","meta_description":"Témoignages de clients sur les services d’avocate Israël et notaire : divorces, droit de garde Israël, pension alimentaire Israël, litiges familiaux et actes notariés."},{"page_url":"https://www.avocate-notaire.com/prenez-rdv","title_tag":"Rendez-vous Avocate Israël | Maayan Abihssira","meta_description":"Prenez rendez-vous avec votre avocate Israël et notaire à Ashkelon pour droit immobilier, divorces, droit de la famille, faillite Israël et actes notariés."},{"page_url":"https://www.avocate-notaire.com/contact","title_tag":"Contact Avocate Israël Ashkelon | Maayan Abihssira","meta_description":"Contactez votre avocate Israël et notaire à Ashkelon pour conseil juridique Ashkelon, services juridiques Israël, actes notariés et successions internationales."}],"keywords":["Avocate Israël","Avocat français Israël","Notaire Israël","Droit immobilier","Services juridiques Israël","Droit de la famille","Divorces","Droit de garde Israël","Pension alimentaire Israël","Procédures civiles Israël","Tribunaux Israël","Traductions notariées Israël","Actes notariés","Succession Israël","Testament Israël","Conseil juridique Ashkelon","Litiges familiaux","Faillite Israël","Règlement des dettes Israël","Expertise en droit français Israël","Achat immobilier Israël","Vente immobilière Israël"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": "https://www.avocate-notaire.com/#legalservice",
  "name": "Cabinet de Maître Maayan Abihssira, Avocate et Notaire",
  "url": "https://www.avocate-notaire.com/",
  "image": "https://static.wixstatic.com/media/748257_5997c4229b5c4c069137473e5c3c608e~mv2.png/v1/crop/x_0,y_5,w_500,h_490/fill/w_417,h_409,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Maayan%20ABIHSSIRA.png",
  "logo": "https://static.wixstatic.com/media/748257_5997c4229b5c4c069137473e5c3c608e%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/748257_5997c4229b5c4c069137473e5c3c608e%7Emv2.png",
  "description": "Cabinet d'avocate et notaire fondé en 2008 par Me Maayan Abihssira, offrant des services juridiques en hébreu, français et anglais à une clientèle locale en Israël et internationale (France, Canada, États‑Unis).",
  "foundingDate": "2008",
  "founder": {
    "@type": "Person",
    "name": "Maayan Abihssira",
    "jobTitle": "Avocate et Notaire",
    "email": [
      "ma@avocate-notaire.com",
      "avocate.maayan@gmail.com"
    ]
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6 Rue Balfour",
    "addressLocality": "Ashkelon",
    "addressCountry": "IL"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Ashkelon"
    },
    {
      "@type": "City",
      "name": "Ashdod"
    },
    {
      "@type": "City",
      "name": "Jérusalem"
    },
    {
      "@type": "City",
      "name": "Tel-Aviv"
    },
    {
      "@type": "City",
      "name": "Netanya"
    },
    {
      "@type": "Country",
      "name": "France"
    },
    {
      "@type": "Country",
      "name": "Canada"
    },
    {
      "@type": "Country",
      "name": "États-Unis"
    }
  },
  "telephone": [
    "+972545933871",
    "+33757990165"
  ],
  "email": "ma@avocate-notaire.com",
  "sameAs": [
    "https://www.facebook.com",
    "https://x.com",
    "https://www.linkedin.com",
    "https://www.pinterest.com",
    "https://www.whatsapp.com"
  ],
  "serviceLanguage": [
    {
      "@type": "Language",
      "name": "Hébreu"
    },
    {
      "@type": "Language",
      "name": "Français"
    },
    {
      "@type": "Language",
      "name": "Anglais"
    }
  ],
  "slogan": "Votre Avocate et Notaire en Israël",
  "knowsAbout": [
    "Droit immobilier",
    "Droit de la famille",
    "Droit des contrats",
    "Droit civil",
    "Faillite personnelle",
    "Droit international privé",
    "Successions France / Israël",
    "Droit français et européen"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Domaines d'expertise",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Immobilier",
          "description": "Achat et/ou vente de biens immobiliers neufs ou de deuxième main, rédaction de contrat locatif."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Famille",
          "description": "Contrats, divorce, garde des enfants, pension alimentaire, litiges, testament et succession."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Procédures civiles",
          "description": "Procédures et assignations auprès des tribunaux israéliens."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Actes notariés",
          "description": "Tout acte notarié."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Contrats",
          "description": "Tout type de contrat."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Dettes et faillite personnelle",
          "description": "Dossiers de dettes et faillite personnelle."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Droit international",
          "description": "Expertises en droit français et européen notamment en matière de successions."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
