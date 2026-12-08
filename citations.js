(function () {
  "use strict";

  function text(el, value) {
    if (el) el.textContent = value;
  }

  fetch("citations.json", { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("citations.json " + res.status);
      return res.json();
    })
    .then(function (data) {
      var checked = data.checked || "";
      var total = String(data.citations);
      var h = String(data.h_index);
      var papers = data.papers || {};

      document.querySelectorAll("[data-cite-total]").forEach(function (el) {
        text(el, total);
      });
      document.querySelectorAll("[data-cite-h]").forEach(function (el) {
        text(el, h);
      });
      document.querySelectorAll("[data-cite-checked]").forEach(function (el) {
        if (checked) text(el, checked);
      });
      document.querySelectorAll("[data-cite]").forEach(function (el) {
        var key = el.getAttribute("data-cite");
        if (key && Object.prototype.hasOwnProperty.call(papers, key)) {
          text(el, String(papers[key]));
        }
      });
      document.querySelectorAll("[data-cite-knee-label]").forEach(function (el) {
        if (papers.knee != null) {
          text(el, "Knee osteoporosis diagnosis · " + papers.knee + " citations");
        }
      });
      document.querySelectorAll("[data-cite-summary]").forEach(function (el) {
        text(
          el,
          total + " citations, h-index " + h + ", checked " + checked
        );
      });
    })
    .catch(function () {
      /* Keep static fallbacks in the HTML. */
    });
})();
