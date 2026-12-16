/* ============================================================================
   ACE — page link-in-bio
   ----------------------------------------------------------------------------
   POUR AJOUTER UN LIEN : copier une ligne dans LINKS et l'éditer.
   Rien d'autre à toucher (ni HTML ni CSS).

     { label: "YouTube",  handle: "@AfricanCodeEntrepreneurship",
       href: "https://www.youtube.com/@…", icon: "youtube" },

   Icônes disponibles : facebook · instagram · tiktok · mail · globe ·
                        youtube · linkedin · x · code · link
   ========================================================================== */

const EMAIL = "african.code.entrepreunarship@gmail.com";

const LINKS = [
  {
    label: "Afribook",
    handle: "www.afribook.net/u/aceo39",
    href: "https://www.afribook.net/u/aceo39",
    icon: "link",
  },
  {
    label: "Pompa Roho",
    handle: "www.pomparoho.com",
    href: "https://www.pomparoho.com",
    icon: "globe",
  },
  {
    label: "Facebook",
    handle: "ACE — African Code & Entrepreneurship",
    href: "https://www.facebook.com/profile.php?id=61597680958215",
    icon: "facebook",
  },
  {
    label: "TikTok",
    handle: "@a_c_e.official",
    href: "https://www.tiktok.com/@a_c_e.official?is_from_webapp=1&sender_device=pc",
    icon: "tiktok",
  },
  {
    label: "Instagram",
    handle: "@african.code.entrepreneurship",
    href: "https://www.instagram.com/african.code.entrepreneurship?knvt=MXZ1MXh5dmV4OTh2Yg==",
    icon: "instagram",
  },
  {
    label: "E-mail",
    handle: EMAIL,
    href: "mailto:" + EMAIL,
    icon: "mail",
  },

  /* ————— à venir, à décommenter quand le lien existe —————
  { label: "Clash of School", handle: "Projet ACE",   href: "https://…", icon: "code" },
  { label: "Site web",        handle: "africancode…", href: "https://…", icon: "globe" },
  ————————————————————————————————————————————————————————— */
];

/* --------------------------------------------------------------- icônes -- */
const ICONS = {
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram:
    '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/>' +
    '<circle cx="12" cy="12" r="4.2"/>' +
    '<circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/>',
  tiktok:
    '<path d="M14.5 3v11.2a4.6 4.6 0 1 1-4.6-4.6c.35 0 .7.04 1 .1"/>' +
    '<path d="M14.5 3c.5 2.6 2.5 4.4 5.2 4.7"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6.2 9 6.4 9-6.4"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/>' +
    '<path d="M12 2.5a15 15 0 0 1 4 9.5 15 15 0 0 1-4 9.5 15 15 0 0 1-4-9.5 15 15 0 0 1 4-9.5z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9.2 5.2 2.8-5.2 2.8z"/>',
  linkedin:
    '<path d="M16.5 8.5A5.5 5.5 0 0 1 22 14v6h-3.6v-6a1.9 1.9 0 0 0-3.8 0v6H11V8.5h3.6v1.4A5.4 5.4 0 0 1 16.5 8.5z"/>' +
    '<rect x="2" y="9" width="3.6" height="11"/><circle cx="3.8" cy="4.2" r="1.9"/>',
  x: '<path d="M4 4.5 20 19.5"/><path d="M20 4.5 4 19.5"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  link:
    '<path d="M14 4h6v6"/><path d="M20 4 10.5 13.5"/>' +
    '<path d="M18 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 19V6A1.5 1.5 0 0 1 3.5 4.5H10"/>',
};

/* ------------------------------------------------------------- rendu ----- */
function buildLink(item, index) {
  const external = !/^mailto:/.test(item.href);

  const a = document.createElement("a");
  a.className = "link reveal";
  a.href = item.href;
  a.style.setProperty("--d", 140 + index * 70 + "ms");
  if (external) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", item.label + " — " + item.handle + " (nouvel onglet)");
  }

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("class", "link__icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.6");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = ICONS[item.icon] || ICONS.link;

  const body = document.createElement("span");
  body.className = "link__body";

  const label = document.createElement("span");
  label.className = "link__label";
  label.textContent = item.label;

  const handle = document.createElement("span");
  handle.className = "link__handle";
  handle.textContent = item.handle;

  body.append(label, handle);

  const arrow = document.createElement("span");
  arrow.className = "link__arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = external ? "↗" : "→";

  a.append(icon, body, arrow);
  return a;
}

const mount = document.getElementById("links");
if (mount) {
  if (LINKS.length) {
    const frag = document.createDocumentFragment();
    LINKS.forEach((item, i) => frag.appendChild(buildLink(item, i)));
    mount.appendChild(frag);
  } else {
    mount.insertAdjacentHTML(
      "beforeend",
      '<p class="intro" style="text-align:center">Les liens arrivent bientôt.</p>'
    );
  }
}

/* ---------------------------------------------------- copier l'e-mail ---- */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // file:// ou contexte non sécurisé : repli sur l'ancienne API
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy") ? resolve() : reject(new Error("copy refused"));
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(ta);
    }
  });
}

const copyBtn = document.getElementById("copy-mail");
if (copyBtn) {
  const original = copyBtn.textContent;
  copyBtn.addEventListener("click", () => {
    copyText(EMAIL)
      .then(() => showToast("Adresse copiée"))
      .catch(() => showToast("Copie impossible — " + EMAIL));

    copyBtn.classList.add("is-done");
    copyBtn.textContent = "Adresse copiée";
    setTimeout(() => {
      copyBtn.classList.remove("is-done");
      copyBtn.textContent = original;
    }, 2200);
  });
}

/* ---------------------------------------------------------------- pied --- */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
