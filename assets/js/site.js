/* MBS_HIC_REG is the NJ HIC registration number.
   Leave it "" and the footer line stays hidden.
   Set it to the number Jason provides, nothing else.
*/
window.MBS_HIC_REG = "";

(function () {
  "use strict";

  var API = "https://mbs-cms-api.jasonmarcial95.workers.dev";

  var toggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.getElementById("mobile-nav");

  function setNav(open) {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setNav(!mobileNav.classList.contains("is-open"));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!mobileNav || !mobileNav.classList.contains("is-open")) return;
    setNav(false);
    if (toggle) toggle.focus();
  });

  var hic = String(window.MBS_HIC_REG || "").trim();
  document.querySelectorAll("[data-hic]").forEach(function (el) {
    if (!hic) {
      el.remove();
      return;
    }
    el.hidden = false;
    el.textContent = "NJ HIC Reg. # " + hic;
  });

  document.querySelectorAll("[data-project]").forEach(function (link) {
    link.addEventListener("click", function () {
      var select = document.getElementById("project");
      var value = link.getAttribute("data-project");
      if (select && value) select.value = value;
    });
  });

  var form = document.getElementById("estimateForm");
  if (!form) return;

  var town = document.getElementById("town");
  var otherWrap = document.getElementById("otherTownWrap");
  var otherTown = document.getElementById("otherTown");
  var phone = document.getElementById("phone");
  var status = document.getElementById("formStatus");

  function digitCount(value) {
    return (String(value).match(/\d/g) || []).length;
  }

  function syncOtherTown() {
    var show = town.value === "Other";
    otherWrap.hidden = !show;
    otherTown.required = show;
    if (!show) {
      otherTown.value = "";
      otherTown.setCustomValidity("");
    }
  }

  town.addEventListener("change", syncOtherTown);
  phone.addEventListener("input", function () {
    phone.setCustomValidity("");
  });

  function showError(message) {
    status.hidden = false;
    status.className = "form-status is-error";
    status.innerHTML = message;
  }

  function showSuccess() {
    var panel = document.getElementById("estimatePanel");
    panel.innerHTML =
      '<div class="thanks" role="status">' +
        '<p class="thanks-kicker">Request received</p>' +
        "<h3>We have your bathroom estimate request.</h3>" +
        '<p>We will call you to set a time at the house. You can also call <a href="tel:+16099084407">(609) 908-4407</a>.</p>' +
      "</div>";
    var heading = panel.querySelector("h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;
    status.textContent = "";

    var honey = document.getElementById("company_website");
    if (honey && honey.value.trim()) {
      showSuccess();
      return;
    }

    phone.setCustomValidity("");
    if (digitCount(phone.value) < 10) {
      phone.setCustomValidity("Enter a phone number with at least 10 digits.");
    }
    if (!form.reportValidity()) return;

    var townValue = town.value;
    var townLine = townValue;
    if (townValue === "Other") townLine = "Other — " + otherTown.value.trim();

    var photo = document.getElementById("photoNote").value.trim();
    var description = [
      "Source: mbsbathrooms.com",
      "Project type: " + document.getElementById("project").value,
      "Town: " + townLine,
      "Timeline: " + document.getElementById("timeline").value,
      "Description: " + document.getElementById("description").value.trim(),
      "Photo note: " + (photo || "None")
    ].join("\n");

    var btn = document.getElementById("estimateSubmit");
    btn.disabled = true;
    btn.textContent = "Sending…";

    fetch(API + "/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subcontractor_id: null,
        subcontractor_name: "Bathroom Estimate — mbsbathrooms.com",
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: phone.value.trim(),
        address: townLine,
        project_description: description
      })
    }).then(function (res) {
      if (!res.ok) throw new Error("server");
      showSuccess();
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = "Book a bathroom estimate";
      showError('We could not send the form. Call <a href="tel:+16099084407">(609) 908-4407</a> and we will set up the estimate.');
    });
  });
})();
