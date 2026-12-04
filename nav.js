document.addEventListener("DOMContentLoaded", function() {
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("embed") === "1") {
        return;
    }

    var rootPath = "./";
    var scripts = document.getElementsByTagName("script");
    for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute("src");
        if (src && src.indexOf("nav.js") !== -1) {
            rootPath = src.replace("nav.js", "");
            break;
        }
    }

    var nav = document.createElement("nav");
    nav.className = "persistent-nav";
    nav.setAttribute("aria-label", "Navigazione principale");

    var inner = document.createElement("div");
    inner.className = "nav-inner";

    // Top row: brand, WebGIS CTA, section jump selector, mobile menu toggle
    var topRow = document.createElement("div");
    topRow.className = "nav-top";

    var brandDiv = document.createElement("div");
    brandDiv.className = "nav-brand";
    var brandLink = document.createElement("a");
    brandLink.href = rootPath + "index.html";
    brandLink.textContent = "Parma 2050";
    brandDiv.appendChild(brandLink);

    var brandTag = document.createElement("span");
    brandTag.className = "nav-brand-tag";
    brandTag.textContent = "PUG PR050";
    brandDiv.appendChild(brandTag);
    topRow.appendChild(brandDiv);

    var actionsDiv = document.createElement("div");
    actionsDiv.className = "nav-actions";

    var webgisLink = document.createElement("a");
    webgisLink.href = rootPath + "mappa.html";
    webgisLink.className = "nav-webgis-cta";
    webgisLink.textContent = "Mappa WebGIS";
    actionsDiv.appendChild(webgisLink);

    // Build "In questa pagina..." selector skipping chrome and TOC containers
    var headers = document.querySelectorAll("main h2, main h3, article h2, article h3");
    var pageLinks = [];
    headers.forEach(function(header, index) {
        if (
            header.closest("nav") ||
            header.closest("header") ||
            header.closest("#dati-accessibili") ||
            header.closest("#mappa-sezione")
        ) {
            return;
        }
        var text = header.textContent.replace(/\s+/g, " ").trim();
        if (!text) return;
        var id = header.getAttribute("id");
        if (!id) {
            id = "sec-" + index;
            header.setAttribute("id", id);
        }
        pageLinks.push({ text: text, id: id });
    });

    if (pageLinks.length > 0) {
        var select = document.createElement("select");
        select.className = "nav-page-select";
        select.setAttribute("aria-label", "Salta a una sezione della pagina");

        var defOption = document.createElement("option");
        defOption.text = "In questa pagina...";
        defOption.value = "";
        select.add(defOption);

        pageLinks.forEach(function(link) {
            var option = document.createElement("option");
            option.text = link.text.length > 52 ? link.text.substring(0, 49) + "..." : link.text;
            option.value = "#" + link.id;
            select.add(option);
        });

        select.onchange = function() {
            if (this.value) window.location.hash = this.value;
        };
        actionsDiv.appendChild(select);
    }

    var toggleBtn = document.createElement("button");
    toggleBtn.className = "nav-toggle";
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-label", "Apri o chiudi menu");
    toggleBtn.textContent = "Menu";
    toggleBtn.onclick = function() {
        var menu = document.getElementById("navMenu");
        if (menu) menu.classList.toggle("active");
    };
    actionsDiv.appendChild(toggleBtn);

    topRow.appendChild(actionsDiv);
    inner.appendChild(topRow);

    // Second row: section navigation tabs
    var sections = [
        { label: "Home", path: "index.html", match: "__ROOT__" },
        { label: "Introduzione", path: "introduzione/index.html", match: "/introduzione/" },
        { label: "Temi", path: "temi/index.html", match: "/temi/" },
        { label: "Vision", path: "vision/index.html", match: "/vision/" },
        { label: "Scenari", path: "scenari/index.html", match: "/scenari/" },
        { label: "Schemi", path: "schemi/index.html", match: "/schemi/" },
        { label: "Atlante", path: "atlante/index.html", match: "/atlante/" },
        { label: "Disciplina", path: "disciplina/index.html", match: "/disciplina/" },
        { label: "Vincoli", path: "vincoli/index.html", match: "/vincoli/" },
        { label: "VALSAT", path: "valsat/index.html", match: "/valsat/" },
        { label: "Controdeduzioni", path: "controdeduzioni/index.html", match: "/controdeduzioni/" }
    ];

    var currentPath = window.location.pathname;
    var isHome = rootPath === "./" && (currentPath.endsWith("/") || currentPath.endsWith("/index.html"));
    var linksRow = document.createElement("div");
    linksRow.className = "nav-links-row";
    linksRow.id = "navMenu";

    sections.forEach(function(sec) {
        var a = document.createElement("a");
        a.href = rootPath + sec.path;
        a.textContent = sec.label;
        var active = sec.match === "__ROOT__" ? isHome : currentPath.indexOf(sec.match) !== -1;
        if (active) {
            a.className = "nav-active";
        }
        linksRow.appendChild(a);
    });

    inner.appendChild(linksRow);
    nav.appendChild(inner);
    document.body.insertBefore(nav, document.body.firstChild);

    // Append clean shared footer on non-WebGIS pages when missing
    var isWebGis = document.body.classList.contains("page-webgis") || currentPath.endsWith("/mappa.html");
    if (!isWebGis && !document.querySelector("body > footer")) {
        var footer = document.createElement("footer");
        footer.className = "site-footer";
        footer.innerHTML =
            '<span><strong>Parma 2050 (non ufficiale)</strong> — Documenti ufficiali del PUG PR050 accessibili sul web.</span>' +
            '<div class="site-footer-links">' +
            '<a href="' + rootPath + 'index.html">Indice</a>' +
            '<a href="' + rootPath + 'mappa.html">Mappa WebGIS</a>' +
            '<a href="' + rootPath + 'colophon.html">Colophon</a>' +
            '<a href="https://pianificazioneterritoriale.comune.parma.it/ADOZIONE-PUG-PR050.aspx">Archivio Comune di Parma</a>' +
            '</div>';
        document.body.appendChild(footer);
    }
});
