document.addEventListener("DOMContentLoaded", function() {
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

    // Top row: brand, WebGIS CTA, section jump selector, mobile menu toggle
    var topRow = document.createElement("div");
    topRow.className = "nav-top";

    var brandDiv = document.createElement("div");
    brandDiv.className = "nav-brand";
    var brandLink = document.createElement("a");
    brandLink.href = rootPath + "index.html";
    brandLink.textContent = "Parma 2050";
    brandDiv.appendChild(brandLink);
    topRow.appendChild(brandDiv);

    var actionsDiv = document.createElement("div");
    actionsDiv.className = "nav-actions";

    var webgisLink = document.createElement("a");
    webgisLink.href = rootPath + "mappa.html";
    webgisLink.className = "nav-webgis-cta";
    webgisLink.textContent = "Mappa WebGIS";
    actionsDiv.appendChild(webgisLink);

    // Build "In questa pagina..." selector if headings exist
    var headers = document.querySelectorAll("main h2, main h3, main h4, article h2, article h3, article h4, body > h2, body > h3");
    var pageLinks = [];
    headers.forEach(function(header, index) {
        if (header.closest("nav") || header.closest("header") || header.closest("#dati-accessibili") || header.closest("#mappa-sezione")) {
            return;
        }
        var text = header.textContent.trim();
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
            option.text = link.text.length > 32 ? link.text.substring(0, 29) + "..." : link.text;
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
    toggleBtn.textContent = "☰ Menu";
    toggleBtn.onclick = function() {
        var menu = document.getElementById("navMenu");
        if (menu) menu.classList.toggle("active");
    };
    actionsDiv.appendChild(toggleBtn);

    topRow.appendChild(actionsDiv);
    nav.appendChild(topRow);

    // Second row: wrapping section links
    var sections = [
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
    var linksRow = document.createElement("div");
    linksRow.className = "nav-links-row";
    linksRow.id = "navMenu";

    sections.forEach(function(sec) {
        var a = document.createElement("a");
        a.href = rootPath + sec.path;
        a.textContent = sec.label;
        if (currentPath.indexOf(sec.match) !== -1) {
            a.className = "nav-active";
        }
        linksRow.appendChild(a);
    });

    nav.appendChild(linksRow);
    document.body.insertBefore(nav, document.body.firstChild);
});
