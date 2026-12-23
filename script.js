(function () {
  var WHATSAPP_NUMBER = "919810095405";

  // Mobile menu toggle
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Appointment enquiry form -> opens pre-filled WhatsApp message
  var form = document.getElementById("enquiry-form");
  var feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("patient-name").value || "").trim();
      var phone = (document.getElementById("patient-phone").value || "").trim();
      var preferred = (document.getElementById("preferred-day").value || "").trim();
      var note = (document.getElementById("patient-note").value || "").trim();

      if (!name || !phone) {
        feedback.textContent = "Please enter your name and phone number.";
        feedback.classList.add("is-error");
        return;
      }

      feedback.classList.remove("is-error");

      var lines = [
        "Hello, I would like to enquire about an appointment with Dr. Anand Vadehra.",
        "Name: " + name,
        "Phone: " + phone
      ];

      if (preferred) {
        lines.push("Preferred Day/Time: " + preferred);
      }
      if (note) {
        lines.push("Note: " + note);
      }

      var url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(lines.join("\n"));

      feedback.textContent = "Opening WhatsApp with your enquiry details…";
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();
