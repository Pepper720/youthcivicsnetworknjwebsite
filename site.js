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
  const EMAIL = "youthcivicsnetworknj@gmail.com";

  const SUBJECTS = {
    updates: "YCN NJ class updates",
    lcl: "I want to start a YCN NJ chapter",
    policy: "Policy team application",
    host: "Hosting YCN NJ at our venue",
    book: "Booking a personalized lesson",
    register: "Registering for a YCN NJ virtual class",
    partner: "Working with YCN NJ Policy (school board / town council)",
  };
  const BODIES = {
    updates: "Parent/guardian name:\nChild's grade:\nTown:\n",
    register: "Parent/guardian name:\nStudent's first name:\nGrade:\nWhich class:\n",
    partner: "Name and role:\nBoard or council:\nTown:\nWhat you'd like to discuss:\n",
    host: "Venue name:\nTown:\nPreferred days/times:\nRoom capacity:\nContact name & phone:\n",
  };
  const mailto = (subject, body = "") =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;

  const linkFor = (key) => LINKS[key] || mailto(SUBJECTS[key], BODIES[key]);
  window.YCN = { linkFor };   // used by things built after the page loads, like the game's report card
  document.querySelectorAll("[data-link]").forEach((a) => { a.href = linkFor(a.dataset.link); });

  /* ------------------------------------------------------------------
     TAP TO EXPAND (phones only). On larger screens everything is open.
     - <details class="m-collapse">: lesson bullets.
     - <section class="fold"> with an h2 and a .fold-body: long pages like
       the privacy policy. The heading stays a heading; on phones it gets
       a button inside it that opens and closes the section.
     ------------------------------------------------------------------ */
  (function () {
    const phone = matchMedia("(max-width: 600px)");
    const folds = [...document.querySelectorAll(".fold")];
    const setFold = (f, open) => {
      f.querySelector(".fold-body").hidden = !open;
      f.querySelector(".fold-btn").setAttribute("aria-expanded", open);
    };
    const apply = () => {
      document.querySelectorAll("details.m-collapse").forEach((d) => { d.open = !phone.matches; });
      folds.forEach((f) => {
        const head = f.querySelector("h2"), btn = head.querySelector(".fold-btn");
        if (phone.matches && !btn) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "fold-btn";
          b.append(...head.childNodes);
          b.addEventListener("click", () => setFold(f, b.getAttribute("aria-expanded") !== "true"));
          head.append(b);
          setFold(f, false);
        } else if (!phone.matches && btn) {
          setFold(f, true);
          btn.replaceWith(...btn.childNodes);
        }
      });
    };
    // A link to something inside a closed section (like #children) opens that section first.
    const openTarget = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const t = id && document.getElementById(id);
      const f = t && t.closest(".fold");
      if (f && f.querySelector(".fold-btn")) { setFold(f, true); t.scrollIntoView(); }
    };
    apply();
    phone.addEventListener("change", apply);
    window.addEventListener("hashchange", openTarget);
    openTarget();
  })();

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const setNav = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Menu";
  };
  const isOpen = () => nav.classList.contains("open");
  toggle.addEventListener("click", () => setNav(!isOpen()));
  // Choosing a link or tapping anywhere outside the menu closes it.
  document.addEventListener("click", (e) => {
    if (isOpen() && !toggle.contains(e.target) && (!nav.contains(e.target) || e.target.closest("a"))) setNav(false);
  });
  // Escape closes the open phone menu and puts focus back on its button.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) { setNav(false); toggle.focus(); }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     LOADER: shows the green YCN logo while the first page of a visit
     loads. The script at the top of each page skips it when you move
     between our own pages. Nothing is stored in the browser.
     ------------------------------------------------------------------ */
  (function () {
    const loader = document.getElementById("loader");
    if (loader.hidden) return;
    const MIN_MS = 450;        // keep it up long enough to read as intentional, not a flicker
    const hide = () => loader.classList.add("is-hidden");
    const finish = () => setTimeout(hide, Math.max(0, MIN_MS - performance.now()));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    setTimeout(hide, 4000); // slow connection: show the page anyway
  })();

})();
