/* Shared by every YCN NJ page. */
(function () {
  /* ------------------------------------------------------------------
     EDIT THESE LINKS. Paste each Google Form URL between the quotes.
     Any link left empty falls back to an email to the state inbox,
     so nothing on the site is ever a dead end.
     ------------------------------------------------------------------ */
  const LINKS = {
    lcl:    "https://docs.google.com/forms/d/1UYhS-SpGuTPJBoRbWd6klu7wYZXJddHsXnLIn36KJEM/viewform",  // Local Chapter Leader Interest - YCN NJ
    policy: "https://docs.google.com/forms/d/e/1FAIpQLSdUR1ZhtWIwKSgWHwo_g6d8huIlMfxuomDPG_PrO6q08OEJaA/viewform",  // Policy Team Application
    host:   "https://docs.google.com/forms/d/e/1FAIpQLScwSDzGuP5D3pSpzYpoCa_CJOVVJn-XEYsM2CRQOcJjruhG4A/viewform",  // Offer us a space
    book:   "https://docs.google.com/forms/d/e/1FAIpQLSdbLR-_1PwZUBv1T381yempPn4v-GyU_Ox_2jVCaUIDurVjpQ/viewform",  // Book a personalized lesson or civics experience
    partner: "",  // Optional form for school boards / town councils (otherwise opens an email)
    register: "https://docs.google.com/forms/d/e/1FAIpQLSe712yDb3K_MzStetHon3wad4GOps1-qmuGa4dsxVigmShPJQ/viewform",  // Virtual class sign-up form (from setupSignupForm's log). Online classes link here instead of to Google Meet.
    updates: "https://docs.google.com/forms/d/e/1FAIpQLScMV40Cbc3ZPrDLa7sHsSVmzaVbXFWmkcNi0P2aXIXR6vohqQ/viewform",  // Chapter session updates form
  };
  /* Optional: make each chapter card preselect its town in the updates form.
     In the form, open ⋮ → "Get pre-filled link", pick any chapter, click "Get link",
     and copy the "entry.123456789" part of that link into the quotes below.
     Each card sends its data-chapter name (or data-prefill, if set), which must
     match the form's answer option exactly. */
  const UPDATES_CHAPTER_FIELD = "entry.98346331";
  const EMAIL = "youthcivicsnetworknj@gmail.com";

  const SUBJECTS = {
    lcl: "I want to start a YCN NJ chapter",
    policy: "Policy department application",
    host: "Hosting YCN NJ at our venue",
    book: "Booking a personalized lesson",
    register: "Registering for a YCN NJ virtual class",
    partner: "Working with YCN NJ Policy (school board / town council)",
  };
  const BODIES = {
    register: "Parent/guardian name:\nStudent's first name:\nGrade:\nWhich class:\n",
    partner: "Name and role:\nBoard or council:\nTown:\nWhat you'd like to discuss:\n",
    host: "Venue name:\nTown:\nPreferred days/times:\nRoom capacity:\nContact name & phone:\n",
  };
  const mailto = (subject, body = "") =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;

  const linkFor = (key) => LINKS[key] || mailto(SUBJECTS[key], BODIES[key]);
  window.YCN = { linkFor };   // used by things built after the page loads, like the game's report card
  document.querySelectorAll("[data-link]").forEach((a) => { a.href = linkFor(a.dataset.link); });
  // Chapter cards (Education page only)
  document.querySelectorAll("[data-chapter]").forEach((a) => {
    const chapter = a.dataset.chapter;
    const answer = a.dataset.prefill || chapter;
    if (LINKS.updates) {
      a.href = UPDATES_CHAPTER_FIELD
        ? `${LINKS.updates}?usp=pp_url&${UPDATES_CHAPTER_FIELD}=${encodeURIComponent(answer)}`
        : LINKS.updates;
    } else {
      a.href = mailto(`Session updates: ${chapter} chapter`,
        "Parent/guardian name:\nChild's grade:\nBest email to reach you:\n");
    }
  });


  /* ------------------------------------------------------------------
     TAP TO EXPAND (phones only): <details class="m-collapse"> sections
     start closed on phones and are always open on larger screens.
     ------------------------------------------------------------------ */
  (function () {
    const phone = matchMedia("(max-width: 600px)");
    const all = () => document.querySelectorAll("details.m-collapse");
    const apply = () => all().forEach((d) => {
      d.open = !phone.matches;
      const s = d.querySelector(":scope > summary");
      if (s) phone.matches ? s.removeAttribute("tabindex") : s.setAttribute("tabindex", "-1");
    });
    // On larger screens the summary is just a heading: clicking it shouldn't collapse anything.
    document.addEventListener("click", (e) => {
      const s = e.target.closest("details.m-collapse > summary");
      if (s && !phone.matches) e.preventDefault();
    });
    // A link to something inside a closed section (like #children) opens that section first.
    const openTarget = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const t = id && document.getElementById(id);
      const d = t && t.closest("details");
      if (d && !d.open) { d.open = true; t.scrollIntoView(); }
    };
    apply();
    phone.addEventListener("change", apply);
    window.addEventListener("hashchange", openTarget);
    openTarget();
  })();

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  const closeNav = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); };
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") closeNav();
  });
  // Escape closes the open phone menu and puts focus back on its button.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { closeNav(); toggle.focus(); }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     LOADER: shows the green YCN logo while the page loads and while
     the browser goes to another page (forms, slides, other sites).
     ------------------------------------------------------------------ */
  (function () {
    const loader = document.getElementById("loader");
    const MIN_MS = 450;        // keep it up long enough to read as intentional, not a flicker
    let safety;

    const hide = () => { clearTimeout(safety); loader.classList.add("is-hidden"); };
    const show = () => {
      loader.classList.remove("is-hidden");
      clearTimeout(safety);
      safety = setTimeout(hide, 10000); // never leave someone stuck if a page doesn't open
    };

    // First page load
    const finishFirstLoad = () => setTimeout(hide, Math.max(0, MIN_MS - performance.now()));
    if (document.readyState === "complete") finishFirstLoad();
    else window.addEventListener("load", finishFirstLoad);
    setTimeout(hide, 4000); // slow connection: show the page anyway

    // Coming back with the Back/Forward buttons: no loader at all
    const hideInstantly = () => {
      loader.style.transition = "none";
      hide();
      requestAnimationFrame(() => requestAnimationFrame(() => { loader.style.transition = ""; }));
    };
    window.addEventListener("pageshow", (e) => { if (e.persisted) hideInstantly(); });

    // Leaving for another page
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab / window
      if (a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, location.href);
      if (!/^https?:$/.test(url.protocol)) return;                                   // mailto:, tel:
      if (url.origin === location.origin && url.pathname === location.pathname && url.hash) return; // same-page jump
      e.preventDefault();
      show();
      // let the loader paint before the browser starts leaving
      requestAnimationFrame(() => requestAnimationFrame(() => { location.href = url.href; }));
    });
  })();

})();
