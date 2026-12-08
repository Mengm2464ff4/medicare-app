/* backend/static/js/theme_toggle.js
   Light is the default. The choice is saved in the browser. */
(function () {
  var KEY = "hospital-theme";
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; }
    catch (e) { return "light"; }
  }
  function apply(mode) {
    root.setAttribute("data-theme", mode);
    var icon = document.querySelector("#theme-toggle i");
    if (icon) icon.className = mode === "dark" ? "fas fa-sun" : "fas fa-moon";
  }

  apply(saved()); // as early as possible

  document.addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector(".navbar-nav.ml-auto");
    if (!nav || document.getElementById("theme-toggle")) { apply(saved()); return; }

    var li = document.createElement("li");
    li.className = "nav-item";
    li.innerHTML = '<a class="nav-link" id="theme-toggle" href="#" role="button" title="Switch light / dark"><i class="fas fa-moon"></i></a>';
    nav.insertBefore(li, nav.firstChild);
    apply(saved());

    li.addEventListener("click", function (e) {
      e.preventDefault();
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (err) {}
      apply(next);
    });
  });
})();