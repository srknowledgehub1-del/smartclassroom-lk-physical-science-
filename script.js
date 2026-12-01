/* =====================================================
   EDIT ALL PAGE AND SOCIAL LINKS MANUALLY IN THIS SECTION.
   Use the exact file names or full website URLs.
   WhatsApp example: https://wa.me/94771234567
   Telegram example: https://t.me/YourChannel
   ===================================================== */
const PAGE_LINKS = {
  home: "https://www.smartclassroom-lk-com.workers.dev",
  contact: "contact.html",
  search: "search.html",

  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36",
  telegram: "https://t.me/smartclassroomlk",

  combinedMaths: "combined-maths.html",
  chemistry: "https://chemisy.smartclassroom-lk-com.workers.dev",
  physics: "physics.html",
  generalEnglish: "general-english.html",
  generalKnowledge: "general-knowledge.html",
  ict: "ict.html"
};

/* =====================================================
   ADD ADVERTISEMENTS MANUALLY.
   Put images in an images folder, e.g. images/ad1.jpg.
   Add each advert's image path and click-through URL.
   ===================================================== */
const ADVERTISEMENTS = [
  {
    title: "Advertisement 1",
    image: "brain-electric.jpg",
    link: "https://www.smartclassroom-lk-com.workers.dev"
  },
  {
    title: "Advertisement 2",
    image: "images/ad2.jpg",
    link: "https://example2.com"
  },
  {
    title: "Advertisement 3",
    image: "images/ad3.jpg",
    link: "https://example3.com"
  }
];

/* Connect buttons to the URLs above. */
const LINKS = {
  brandHome: PAGE_LINKS.home,
  homeLink: PAGE_LINKS.home,
  footerHomeLink: PAGE_LINKS.home,
  contactLink: PAGE_LINKS.contact,
  footerContactLink: PAGE_LINKS.contact,
  whatsappButton: PAGE_LINKS.whatsapp,
  telegramButton: PAGE_LINKS.telegram,
  combinedMathsLink: PAGE_LINKS.combinedMaths,
  chemistryLink: PAGE_LINKS.chemistry,
  physicsLink: PAGE_LINKS.physics,
  englishLink: PAGE_LINKS.generalEnglish,
  knowledgeLink: PAGE_LINKS.generalKnowledge,
  ictLink: PAGE_LINKS.ict
};
Object.entries(LINKS).forEach(([id, url]) => {
  const element = document.getElementById(id);
  if (element && url) element.href = url;
});

["whatsappButton", "telegramButton"].forEach(id => {
  const link = document.getElementById(id);
  if (link) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
});

/* Display advertisement cards. */
const adsGrid = document.getElementById("adsGrid");
if (adsGrid) {
  if (ADVERTISEMENTS.length === 0) {
    const note = document.createElement("div");
    note.className = "empty";
    note.textContent = 'Add advertisement images and destination links in the "ADVERTISEMENTS" section of script.js.';
    adsGrid.appendChild(note);
  } else {
    ADVERTISEMENTS.forEach(ad => {
      const card = document.createElement("a");
      card.className = "ad";
      card.href = ad.link || "#";
      if (/^https?:\/\//i.test(card.href)) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      const image = document.createElement("img");
      image.src = ad.image;
      image.alt = ad.title || "Advertisement";
      image.loading = "lazy";
      const title = document.createElement("span");
      title.textContent = ad.title || "Advertisement";
      card.append(image, title);
      adsGrid.appendChild(card);
    });
  }
}

/* English / Sinhala language switcher. */
let currentLanguage = "en";
const languageButton = document.getElementById("languageToggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-si]").forEach(element => {
    element.textContent = element.getAttribute("data-" + language);
  });
  document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach(element => {
    element.placeholder = element.getAttribute("data-placeholder-" + language);
    element.setAttribute("aria-label", element.placeholder);
  });
  if (languageButton) languageButton.textContent = language === "en" ? "සිංහල" : "English";
}
if (languageButton) {
  languageButton.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "si" : "en");
  });
}
setLanguage("en");

/* Search redirects to search.html?q=entered-words.
   Add a working search page URL above; the search page must read ?q=. */
const searchForm = document.getElementById("siteSearch");
if (searchForm) {
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const query = document.getElementById("searchInput").value.trim();
    if (!query) {
      document.getElementById("searchInput").focus();
      return;
    }
    if (!PAGE_LINKS.search || PAGE_LINKS.search === "#") {
      alert('Add your search page URL in the "PAGE_LINKS" section of script.js.');
      return;
    }
    window.location.href = PAGE_LINKS.search + "?q=" + encodeURIComponent(query);
  });
}


/* Back arrow: return to the previous page, or the homepage if opened directly. */
const backButton = document.getElementById("backButton");
if (backButton) {
  backButton.addEventListener("click", event => {
    event.preventDefault();
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = PAGE_LINKS.home;
    }
  });
}
