/* Elite Code Academy — hero headline reveal (word by word, out of a blur).
   Works with noir.css. Keeps the <em> accent words. Safe to remove. */
(function () {
    "use strict";
    var h = document.querySelector(".cx-hero h1");
    if (!h || h.classList.contains("nx-ready")) return;

    var i = 0;
    function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
            if (child.nodeType === 3) {
                var parts = child.textContent.split(/(\s+)/);
                var frag = document.createDocumentFragment();
                parts.forEach(function (p) {
                    if (!p) return;
                    if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
                    var s = document.createElement("span");
                    s.className = "nx-w";
                    s.style.setProperty("--i", i++);
                    s.textContent = p;
                    frag.appendChild(s);
                });
                child.parentNode.replaceChild(frag, child);
            } else if (child.nodeType === 1 && child.tagName !== "BR") {
                split(child);
            }
        });
    }

    var hero = h.closest(".cx-hero");
    if (hero && !hero.querySelector(".nx-emblem")) {
        var em0 = document.createElement("div");
        em0.className = "nx-emblem";
        em0.setAttribute("aria-hidden", "true");
        em0.innerHTML = "<span>{</span><span>}</span>";
        hero.insertBefore(em0, hero.firstChild);
    }
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    split(h);
    h.classList.add("nx-ready");

    var end = 0.35 + i * 0.09 + 0.6; // seconds until the last word is mostly in
    var em = h.querySelector("em");
    if (em) em.style.setProperty("--nx-sweep", (end + 0.2).toFixed(2) + "s");

    var wrap = h.closest(".cx-wrap") || h.parentNode;
    var step = 0;
    Array.prototype.slice.call(wrap.children).forEach(function (el) {
        if (el === h || el.contains(h)) return;
        el.classList.add("nx-follow");
        el.style.setProperty("--nx-d", (end + step * 0.12).toFixed(2) + "s");
        step++;
    });
    var eyebrow = wrap.querySelector(".cx-eyebrow");
    if (eyebrow) eyebrow.style.setProperty("--nx-d", "0.15s");
})();
