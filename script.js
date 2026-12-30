// Interactive features using jQuery (with plain JS fallback if offline)
(function () {
    function init() {
        // Set current year in footer
        var yearEl = document.getElementById("year");
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }

        // Set today's date on Bio-data page
        var dateEl = document.getElementById("current-date");
        if (dateEl) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, "0");
            var mm = String(today.getMonth() + 1).padStart(2, "0");
            var yyyy = today.getFullYear();
            dateEl.textContent = dd + " / " + mm + " / " + yyyy;
        }

        // Dark mode toggle (persisted with localStorage)
        var themeBtn = document.getElementById("theme-toggle");
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
            if (themeBtn) themeBtn.textContent = "Light Mode";
        }
        if (themeBtn) {
            themeBtn.addEventListener("click", function () {
                var isDark = document.body.classList.toggle("dark-mode");
                localStorage.setItem("theme", isDark ? "dark" : "light");
                themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
            });
        }

        // Print button
        var printBtn = document.getElementById("print-btn");
        if (printBtn) {
            printBtn.addEventListener("click", function () {
                window.print();
            });
        }

        // jQuery-powered interactions (with graceful fallback)
        if (window.jQuery) {
            var $ = window.jQuery;

            // Smooth fade-in on page load
            $("main").hide().fadeIn(350);

            // Home page hobby read-more toggle
            $("#hobby-btn").on("click", function () {
                $("#hobby-extra").slideToggle(250);
                var isShowing = $(this).data("open");
                $(this).data("open", !isShowing);
                $(this).text(isShowing ? "Read More →" : "Show Less ↑");
            });

            // Resume collapsible sections
            $(".section-toggle").on("click", function () {
                $(this).toggleClass("collapsed");
                $(this).next(".section-content").slideToggle(250);
            });

            // Collapse / Expand all sections button on Resume
            var allCollapsed = false;
            $("#toggle-all-btn").on("click", function () {
                allCollapsed = !allCollapsed;
                if (allCollapsed) {
                    $(".section-toggle").addClass("collapsed");
                    $(".section-content").slideUp(250);
                    $(this).text("Expand All Sections");
                } else {
                    $(".section-toggle").removeClass("collapsed");
                    $(".section-content").slideDown(250);
                    $(this).text("Collapse All Sections");
                }
            });
        } else {
            // Simple vanilla JS fallback if jQuery CDN isn't reachable
            var hobbyBtn = document.getElementById("hobby-btn");
            var hobbyExtra = document.getElementById("hobby-extra");
            if (hobbyBtn && hobbyExtra) {
                hobbyBtn.addEventListener("click", function () {
                    var hidden = hobbyExtra.style.display === "" || hobbyExtra.style.display === "none";
                    hobbyExtra.style.display = hidden ? "block" : "none";
                    hobbyBtn.textContent = hidden ? "Show Less ↑" : "Read More →";
                });
            }

            var toggles = document.querySelectorAll(".section-toggle");
            toggles.forEach(function (heading) {
                heading.addEventListener("click", function () {
                    heading.classList.toggle("collapsed");
                    var content = heading.nextElementSibling;
                    if (content) {
                        content.style.display = content.style.display === "none" ? "block" : "none";
                    }
                });
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
