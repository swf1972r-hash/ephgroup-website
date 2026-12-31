(function () {
  var menuBtn = document.querySelector("[data-menu-btn]");
  var nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-cluster] button").forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      var group = button.closest("[data-cluster]");
      group.querySelectorAll("button").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
      });
      group.querySelectorAll(".detail").forEach(function (detail) {
        detail.classList.remove("open");
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        var detail = document.getElementById(button.getAttribute("aria-controls"));
        if (detail) detail.classList.add("open");
      }
    });
  });

  var form = document.querySelector("[data-mailto-form]");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var lang = document.documentElement.lang === "en" ? "en" : "de";
    var subjectPrefix = lang === "en" ? "EPH inquiry" : "EPH-Anfrage";
    var topic = String(data.get("topic") || "").trim();
    var name = String(data.get("name") || "").trim();
    var org = String(data.get("org") || "").trim();
    var email = String(data.get("email") || "").trim();
    var message = String(data.get("message") || "").trim();
    var subject = subjectPrefix + (topic ? ": " + topic : "");
    var lines = lang === "en"
      ? [
          "Topic: " + topic,
          "Name: " + name,
          "Organisation: " + org,
          "Email: " + email,
          "",
          message
        ]
      : [
          "Anliegen: " + topic,
          "Name: " + name,
          "Organisation: " + org,
          "E-Mail: " + email,
          "",
          message
        ];
    var href = "mailto:info@ephgroup.eu"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = href;
  });
})();
