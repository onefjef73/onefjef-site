/* Renders the header, project grid, video lightbox and footer from content.js.
   You shouldn't need to edit this file to add or change projects. */
(function () {
  var SITE = window.SITE, PROJECTS = window.PROJECTS || [];
  var body = document.body;
  var root = body.getAttribute("data-root") || "";
  var pageId = body.getAttribute("data-page") || "home";
  var isFile = location.protocol === "file:";
  // The ?v= number on this script's tag is also added to images/videos so updated files aren't stale
  var ver = (document.currentScript && document.currentScript.src.split("?v=")[1]) || "";
  var vq = ver ? "?v=" + ver : "";
  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  function link(path) { return root + path + (isFile ? "index.html" : ""); }
  // Links in content.js: web addresses stay as they are, site pages like "about/#contact" get the right path
  function href(u) {
    if (/^(https?:|mailto:)/.test(u)) return u;
    var parts = u.split("#");
    return link(parts[0]) + (parts[1] ? "#" + parts[1] : "");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Header ---------- */
  var navItems = [{ id: "about", title: "About" }].concat(
    SITE.sections.filter(function (s) { return s.id !== "home"; })
  );
  var navHtml = navItems.map(function (s) {
    return '<li><a href="' + link(s.id + "/") + '"' + (s.id === pageId ? ' class="active" aria-current="page"' : "") +
      ">" + esc(s.title) + "</a></li>";
  }).join("");
  if (SITE.contact) {
    navHtml += '<li class="nav-cta"><a href="' + esc(href(SITE.contact.url)) + '"' + (pageId === "contact" ? ' class="active" aria-current="page"' : "") + '>' + esc(SITE.contact.label) + "</a></li>";
  }

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="capped header-inner">' +
      '<a class="brand" href="' + link("") + '">' +
        '<span class="brand-title">' + esc(SITE.name) + "</span>" +
        '<span class="brand-subtitle">' + esc(SITE.tagline) + "</span>" +
      "</a>" +
      '<button class="menu-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<nav class="site-nav"><ul>' + navHtml + "</ul></nav>" +
    "</div>";
  body.insertBefore(header, body.firstChild);
  var toggle = header.querySelector(".menu-toggle");
  toggle.addEventListener("click", function () {
    var open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* ---------- Grid ---------- */
  var grid = document.getElementById("grid");
  var section = SITE.sections.filter(function (s) { return s.id === pageId; })[0];
  if (grid && section) {
    grid.className = "grid layout-" + (section.layout || "grid");
    grid.innerHTML = section.projects.map(function (id) {
      var p = byId[id];
      if (!p) { console.warn("content.js: no project with id '" + id + "'"); return ""; }
      var thumb = p.thumb ? root + "media/thumbs/" + p.thumb + vq : "";
      var media = p.preview
        ? '<video muted loop playsinline preload="none"' + (thumb ? ' poster="' + thumb + '"' : "") +
            ' data-src="' + root + "media/previews/" + p.preview + vq + '"></video>'
        : thumb ? '<img loading="lazy" src="' + thumb + '" alt="' + esc(p.title) + '">' : "";
      return '<a class="tile" href="#' + esc(p.id) + '" data-id="' + esc(p.id) + '">' +
        '<div class="frame">' + media + '<span class="play" aria-hidden="true"></span></div>' +
        '<div class="caption"><strong title="' + esc(p.title) + '">' + esc(p.title) + "</strong>" +
          (p.client ? '<span class="client">' + esc(p.client) + "</span>" : "") +
        "</div></a>";
    }).join("");

    // Optional intro text above the grid
    var introHtml = section.intro ? '<div class="intro">' + section.intro + "</div>" : "";
    // Credits strip above the homepage videos (the "highlights" line in content.js, split at the dots)
    if (pageId === "home" && typeof SITE.highlights === "string") {
      introHtml = '<ul class="credits">' + SITE.highlights.split("·").map(function (t) {
        return "<li>" + esc(t.trim()) + "</li>";
      }).join("") + "</ul>" + introHtml;
    }
    if (introHtml) grid.insertAdjacentHTML("beforebegin", introHtml);

    // Only download and play preview loops while they're on screen
    var videos = grid.querySelectorAll("video[data-src]");
    var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var v = e.target;
          v.setAttribute("data-visible", e.isIntersecting ? "1" : "");
          if (document.body.classList.contains("lb-locked")) return;
          if (e.isIntersecting) {
            if (!v.getAttribute("src")) v.src = v.getAttribute("data-src");
            var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
          } else if (v.getAttribute("src")) { v.pause(); }
        });
      }, { rootMargin: "100px" });
      Array.prototype.forEach.call(videos, function (v) { io.observe(v); });
    }
  }

  /* ---------- Footer ---------- */
  var ICONS = {
    instagram: "M16 9.032C13.73 9.032 13.462 9.04 12.566 9.081 11.738 9.119 11.288 9.258 10.988 9.374 10.592 9.528 10.308 9.713 10.011 10.01 9.713 10.307 9.529 10.59 9.375 10.987 9.258 11.286 9.12 11.736 9.082 12.565 9.041 13.462 9.032 13.73 9.032 16S9.04 18.538 9.081 19.436C9.119 20.264 9.258 20.714 9.374 21.014A2.638 2.638 0 0010.01 21.991 2.618 2.618 0 0010.987 22.627C11.286 22.744 11.736 22.882 12.565 22.92 13.461 22.961 13.73 22.97 16 22.97S18.539 22.961 19.435 22.92C20.263 22.882 20.713 22.743 21.013 22.627A2.638 2.638 0 0021.99 21.991C22.288 21.694 22.472 21.411 22.626 21.014 22.743 20.715 22.881 20.265 22.919 19.436 22.96 18.539 22.969 18.271 22.969 16.001S22.96 13.462 22.919 12.566C22.881 11.738 22.742 11.288 22.626 10.988 22.472 10.592 22.287 10.308 21.99 10.011 21.693 9.713 21.41 9.529 21.013 9.375 20.714 9.258 20.264 9.12 19.435 9.082 18.538 9.041 18.27 9.032 16 9.032M16 7.5C18.308 7.5 18.598 7.51 19.505 7.551 20.409 7.592 21.027 7.736 21.568 7.946A4.161 4.161 0 0123.074 8.926 4.175 4.175 0 0124.054 10.432C24.264 10.972 24.408 11.59 24.449 12.495 24.49 13.402 24.5 13.692 24.5 16S24.49 18.598 24.449 19.505C24.408 20.409 24.264 21.027 24.054 21.568 23.837 22.127 23.547 22.601 23.074 23.074A4.175 4.175 0 0121.568 24.054C21.028 24.264 20.41 24.408 19.505 24.449 18.598 24.49 18.308 24.5 16 24.5S13.402 24.49 12.495 24.449C11.591 24.408 10.973 24.264 10.432 24.054 9.873 23.837 9.399 23.547 8.926 23.074 8.454 22.601 8.163 22.127 7.946 21.568 7.736 21.028 7.592 20.41 7.551 19.505 7.51 18.598 7.5 18.308 7.5 16S7.51 13.402 7.551 12.495C7.592 11.591 7.736 10.973 7.946 10.432A4.161 4.161 0 018.926 8.926 4.175 4.175 0 0110.432 7.946C10.972 7.736 11.59 7.592 12.495 7.551 13.402 7.51 13.692 7.5 16 7.5ZM16 11.635A4.365 4.365 0 0116 20.365 4.365 4.365 0 1116 11.635ZM16 18.833A2.833 2.833 0 0016 13.167 2.833 2.833 0 1016 18.833ZM20.537 10.443A1.02 1.02 0 0120.537 12.483 1.02 1.02 0 1120.537 10.443Z",
    youtube: "M13.955 18.975l5.227-2.974-5.227-2.974v5.947Zm11.627-7.82C26 12.725 26 16 26 16s0 3.275-.418 4.845a2.513 2.513 0 01-1.768 1.78c-1.56.421-7.814.421-7.814.421s-6.254 0-7.814-.421c-.86-.232-1.538-.914-1.768-1.78C6 19.275 6 16 6 16s0-3.275.418-4.845a2.513 2.513 0 011.768-1.78C9.746 8.954 16 8.954 16 8.954s6.254 0 7.814.421a2.515 2.515 0 011.768 1.78Z",
    linkedin: "M21.571 21.422H21.532V17.234C21.532 15.029 20.335 13.982 18.765 13.982 17.494 13.982 16.933 14.692 16.597 15.178V14.169H14.167C14.204 14.842 14.167 21.422 14.167 21.422H16.597V17.384C16.597 17.159 16.597 16.936 16.672 16.786 16.859 16.338 17.233 15.889 17.906 15.889 18.804 15.889 19.14 16.561 19.14 17.534V21.422H21.57ZM11.663 13.159C12.485 13.159 13.009 12.599 13.009 11.888 13.009 11.141 12.485 10.617 11.663 10.617S10.317 11.177 10.317 11.888 10.841 13.159 11.663 13.159ZM12.859 21.422V14.169H10.429V21.422H12.859ZM22.803 7.962C23.44 7.962 24 8.486 24 9.121V22.879C24 23.514 23.439 24.038 22.804 24.038H9.195C8.523 24.038 7.999 23.514 7.999 22.879V9.121C7.999 8.486 8.56 7.962 9.195 7.962H22.803Z",
    email: "M24.732 19.73V12.236L20.74 16.063 24.732 19.73ZM8.02 20.678H23.845L19.801 16.962 17.371 19.292C16.638 19.914 15.491 19.914 14.789 19.344L12.144 16.866 8.02 20.678ZM7.268 12.3V19.604L11.194 15.977 7.268 12.3ZM23.809 11.32H8.121L15.601 18.327C15.826 18.505 16.278 18.513 16.549 18.285L23.809 11.321ZM24.742 10C25.436 10 26 10.587 26 11.31V20.689C26 21.411 25.436 22 24.742 22H7.258C6.564 22 6 21.411 6 20.688V11.31C6 10.587 6.564 10 7.258 10H24.742Z",
    imdb: "M11.471 10.893H14.895V21.107H12.739V15.373L11.696 21.107H10.136L9.066 15.373V21.107H6.79V10.893H10.042L10.887 15.711 11.472 10.893ZM3 21.107V10.893H5.526V21.107H3ZM22.35 12.909V19.092C22.35 19.728 22.125 20.224 21.676 20.577 21.227 20.931 20.686 21.108 19.071 21.108H16.23V10.894H19.057C20.74 10.894 21.149 11.059 21.63 11.389 22.111 11.719 22.351 12.226 22.351 12.91ZM19.639 12.974C19.639 12.476 19.094 12.522 18.662 12.522V19.382C19.094 19.382 19.639 19.446 19.639 18.963V12.973ZM28.997 13.927V19.868C28.997 20.286 28.812 20.616 28.441 20.858 28.145 20.986 27.891 21.026 27.273 21.026S25.76 20.651 25.583 20.575C25.406 20.499 25.247 21.108 25.247 21.108H23.16V10.894H25.745V13.232C26.005 12.942 26.731 12.491 27.436 12.523 28.141 12.555 29.061 13.071 28.997 13.927ZM26.457 14.197C26.457 13.945 26.34 13.82 26.105 13.82 25.865 13.82 25.746 13.941 25.746 14.183L25.744 19.342C25.744 19.594 25.864 19.769 26.103 19.769 26.338 19.769 26.455 19.594 26.455 19.342L26.457 14.197Z",
    vimeo: "M12.741 9.12c2.236-.424 2.236 3.431 2.776 5.552.501 2.044.848 3.239 1.311 3.239s1.311-1.158 2.275-2.931-.038-3.354-1.889-2.236c.733-4.474 7.712-5.515 6.825-.425s-5.977 9.407-7.48 10.41c-1.542 1.003-2.93-.385-3.431-1.426-.578-1.157-2.313-7.634-2.776-8.174-.463-.54-1.813.54-1.813.54l-.655-.848s2.737-3.277 4.857-3.701Z",
    website: "M16 6a10 10 0 100 20 10 10 0 000-20Zm6.9 6h-2.95a15.6 15.6 0 00-1.38-4.06A8.03 8.03 0 0122.9 12ZM16 8.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM8.26 18A8.2 8.2 0 018 16c0-.69.1-1.36.26-2h3.38a16.5 16.5 0 000 4H8.26Zm.82 2h2.95c.32 1.25.78 2.45 1.38 4.06A7.99 7.99 0 019.08 20Zm2.95-8H9.08a7.99 7.99 0 014.33-4.06A15.6 15.6 0 0012.03 12ZM16 23.96A14.1 14.1 0 0114.09 20h3.82A14.1 14.1 0 0116 23.96ZM18.34 18h-4.68a14.7 14.7 0 010-4h4.68a14.7 14.7 0 010 4Zm.25 6.06A15.6 15.6 0 0019.97 20h2.95a8.03 8.03 0 01-4.33 4.06ZM20.36 18a16.5 16.5 0 000-4h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38Z",
    podcast: "M16 6.5a3.5 3.5 0 00-3.5 3.5v6a3.5 3.5 0 007 0v-6A3.5 3.5 0 0016 6.5ZM10 15.5h1.6a4.4 4.4 0 008.8 0H22a6 6 0 01-5.2 5.95V24h3v1.6h-7.6V24h3v-2.55A6 6 0 0110 15.5Z",
    spotify: "M21.914 14.866a.936.936 0 00.955-1.609c-3.711-2.203-9.583-2.41-13.115-1.338a.934.934 0 10.543 1.79c3.078-.934 8.395-.758 11.618 1.156Zm-.103 2.837a.78.78 0 00-.257-1.072c-3.087-1.897-7.602-2.431-11.234-1.329a.78.78 0 00.453 1.491c3.18-.965 7.278-.487 9.965 1.165a.78.78 0 001.072-.257Zm-1.224 2.721a.624.624 0 00-.207-.857c-2.636-1.611-5.904-1.986-9.713-1.115a.622.622 0 10.277 1.215c3.481-.795 6.437-.471 8.785.964a.622.622 0 00.857-.207ZM16 6c5.523 0 10 4.477 10 10S21.523 26 16 26 6 21.523 6 16 10.477 6 16 6Z"
  };
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<ul class="social">' + (SITE.social || []).map(function (s) {
      var ext = /^https?:/.test(s.url);
      return '<li><a href="' + esc(href(s.url)) + '" title="' + esc(s.label) + '" aria-label="' + esc(s.label) + '"' +
        (ext ? ' target="_blank" rel="noopener"' : "") + '><svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + (ICONS[s.icon] || "") + '"/></svg><span>' + esc(s.label) + "</span></a></li>";
    }).join("") + "</ul>" +
    '<p class="copyright">&copy;' + new Date().getFullYear() + " " + esc(SITE.name) + ".</p>";
  body.appendChild(footer);

  /* ---------- Lightbox ---------- */
  function embedUrl(url) {
    var m;
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/))) {
      return "https://player.vimeo.com/video/" + m[1] + "?autoplay=1&dnt=1" + (m[2] ? "&h=" + m[2] : "");
    }
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/))) {
      return "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0";
    }
    return url;
  }

  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<div class="lb-inner"><div class="lb-video"></div><div class="lb-caption"></div></div>';
  body.appendChild(lb);
  var lbVideo = lb.querySelector(".lb-video"), lbCap = lb.querySelector(".lb-caption");

  // Pause the thumbnail loops behind the player so they don't compete with it
  function pauseAll(pause) {
    Array.prototype.forEach.call(document.querySelectorAll(pause ? ".grid video[src]" : '.grid video[src][data-visible="1"]'), function (v) {
      if (pause) v.pause(); else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
  }

  function open(id) {
    var p = byId[id];
    if (!p || !p.video) return;
    lbVideo.innerHTML = '<iframe src="' + esc(embedUrl(p.video)) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' + esc(p.title) + '"></iframe>';
    lbCap.innerHTML = "<strong>" + esc(p.title) + "</strong>" +
      (p.client ? '<span class="client">' + esc(p.client) + "</span>" : "") +
      (p.description ? "<p>" + esc(p.description) + "</p>" : "");
    lb.classList.add("open");
    pauseAll(true);
    body.classList.add("lb-locked");
  }
  function close() {
    lb.classList.remove("open");
    body.classList.remove("lb-locked");
    lbVideo.innerHTML = "";
    pauseAll(false);
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  function fromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (id && byId[id]) open(id); else if (lb.classList.contains("open")) close();
  }
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lb-close")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();

