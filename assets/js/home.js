// Portada: filtros y búsqueda de publicaciones, y aparición suave de secciones.
(function () {
  var LIMIT = 6;
  var list = document.getElementById("gsm-pubs");
  if (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll(".gsm-pub"));
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".gsm-filter"));
    var input = document.getElementById("gsm-q");
    var empty = document.getElementById("gsm-empty");
    var showAllBtn = document.getElementById("gsm-showall");
    var filter = "all";
    var showAll = false;

    function normalize(s) {
      return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    }

    function apply() {
      var q = normalize(input ? input.value.trim() : "");
      var narrowed = filter !== "all" || q !== "";
      var shown = 0;
      var matches = 0;
      items.forEach(function (el) {
        var ok = (filter === "all" || el.getAttribute("data-cat") === filter) &&
          (!q || normalize(el.getAttribute("data-text")).indexOf(q) !== -1);
        if (ok) matches++;
        var visible = ok && (narrowed || showAll || shown < LIMIT);
        el.hidden = !visible;
        if (visible) shown++;
      });
      if (empty) empty.hidden = matches !== 0;
      if (showAllBtn) showAllBtn.hidden = narrowed || showAll || items.length <= LIMIT;
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.getAttribute("data-filter");
        buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        apply();
      });
    });
    if (input) input.addEventListener("input", apply);
    if (showAllBtn) showAllBtn.addEventListener("click", function () { showAll = true; apply(); });
    apply();
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var sections = document.querySelectorAll(".gsm-section, .gsm-metrics, .gsm-band");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    sections.forEach(function (s) { s.classList.add("gsm-reveal"); io.observe(s); });
  }
})();
