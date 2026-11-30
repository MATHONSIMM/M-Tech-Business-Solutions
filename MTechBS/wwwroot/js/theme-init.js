/* Theme init — runs BEFORE CSS paints to prevent flash.
   Reads localStorage key "mtech-theme" (light or dark).
   The toggle button #theme-toggle switches and persists. */
(function () {
    var root = document.documentElement;
    var KEY  = "mtech-theme";

    function stored() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function save(t) {
        try { localStorage.setItem(KEY, t); } catch (e) {}
    }
    function apply(t) {
        root.setAttribute("data-theme", t === "dark" ? "dark" : "light");
        var m = document.querySelector('meta[name="theme-color"]');
        if (m) m.setAttribute("content", t === "dark" ? "#0f172a" : "#1d4ed8");
    }

    /* Apply immediately so there is no colour flash */
    apply(stored() || "light");

    document.addEventListener("DOMContentLoaded", function () {
        apply(stored() || "light");

        var btn = document.getElementById("theme-toggle");
        if (!btn) return;

        btn.addEventListener("click", function () {
            var current = root.getAttribute("data-theme") || "light";
            var next    = current === "dark" ? "light" : "dark";
            apply(next);
            save(next);
        });
    });
})();
