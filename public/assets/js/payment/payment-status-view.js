/**
 * TIMS INDIA — PAYMENT STATUS PRESENTATION LAYER
 * Renders transparent status & error feedback without fake payment confirmations.
 */
(function () {
  "use strict";

  const STATUS_META = {
    idle: {
      tone: "neutral",
      title: "Authorized Payment Channels Active",
      detail:
        "Use the official Razorpay portal or direct RTGS/NEFT transfer below. No card or banking credentials are collected or stored on this website.",
    },
    redirecting: {
      tone: "info",
      title: "Opening Official Razorpay Payment Portal",
      detail:
        "You are being redirected to Razorpay's hosted page (pages.razorpay.com/cust_FeesPayment). Keep your transaction reference to share with admission@timsindia.com.",
    },
    copied: {
      tone: "success",
      title: "Account Detail Copied",
      detail: "Copied to your clipboard. Double-check that IFSC zeros are numeric (0).",
    },
    error: {
      tone: "error",
      title: "Action Could Not Be Completed",
      detail:
        "Please copy the bank details manually or contact admission@timsindia.com / +91 97664 74925 for assistance.",
    },
  };

  window.TimsPaymentStatusView = {
    render(container, stateKey, customDetail) {
      if (!container) return;
      const meta = STATUS_META[stateKey] || STATUS_META.idle;
      const detail = customDetail || meta.detail;

      container.setAttribute("data-status-tone", meta.tone);
      container.replaceChildren();

      const titleEl = document.createElement("div");
      titleEl.className = "pay-status__title";
      titleEl.textContent = meta.title;

      const detailEl = document.createElement("p");
      detailEl.className = "pay-status__detail";
      detailEl.textContent = detail;

      container.append(titleEl, detailEl);
    },
  };
})();
