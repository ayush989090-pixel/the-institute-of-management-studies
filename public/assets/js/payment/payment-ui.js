/**
 * TIMS INDIA — MODULAR FEE PAYMENT UI RENDERER (PHASE 3 VISUAL POLISH)
 * Cleanly separates UI rendering from payment configuration, API client, and status view.
 * Preserves all verified bank account details, Razorpay hosted link, and zero-secret rules.
 */
(function () {
  "use strict";

  const CONFIG = window.TIMS_PAYMENT_CONFIG;
  const StatusView = window.TimsPaymentStatusView;

  const FALLBACK_PATHS = {
    "external-link":
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "shield-check":
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "copy":
      '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    "check":
      '<path d="M20 6 9 17l-5-5"/>',
    "credit-card":
      '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    "landmark":
      '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    "mail":
      '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  };

  function icon(name, size) {
    if (window.TIMS_ICONS && typeof window.TIMS_ICONS.render === "function") {
      const rendered = window.TIMS_ICONS.render(name, { size: size || 16, strokeWidth: 1.75 });
      if (rendered) return rendered;
    }
    const body = FALLBACK_PATHS[name];
    if (!body) return "";
    const px = Number(size) || 16;
    return `<svg class="tims-icon" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function renderPaymentHub(mount) {
    if (!mount || !CONFIG) return;

    const bankCardsHtml = CONFIG.banks
      .map(
        (bank) => `
        <article class="bank-card" aria-label="${bank.bankName} Account Details">
          <div class="bank-card__top">
            <div>
              <h4 class="bank-card__name">${bank.bankName}</h4>
              <div class="bank-card__branch">${bank.branch}</div>
            </div>
            <span class="bank-card__mode">RTGS / NEFT / IMPS</span>
          </div>

          <dl class="bank-card__specs">
            <div class="bank-card__row">
              <dt>Account Holder</dt>
              <dd>${bank.accountHolder}</dd>
            </div>
            <div class="bank-card__row">
              <dt>Account Number</dt>
              <dd class="bank-card__copy-row">
                <span class="tabular-nums bank-card__code">${bank.accountNumber}</span>
                <button
                  type="button"
                  class="copy-btn"
                  data-pay-copy="${bank.accountNumber}"
                  data-copy-label="${bank.bankName} Account Number"
                >
                  <span class="copy-btn__icon">${icon("copy", 13)}</span>
                  <span class="copy-btn__text">Copy</span>
                </button>
              </dd>
            </div>
            <div class="bank-card__row">
              <dt>IFSC Code</dt>
              <dd class="bank-card__copy-row">
                <span class="tabular-nums bank-card__code">${bank.ifsc}</span>
                <button
                  type="button"
                  class="copy-btn"
                  data-pay-copy="${bank.ifsc}"
                  data-copy-label="${bank.bankName} IFSC Code"
                >
                  <span class="copy-btn__icon">${icon("copy", 13)}</span>
                  <span class="copy-btn__text">Copy</span>
                </button>
              </dd>
            </div>
          </dl>
          <p class="bank-card__hint">IFSC Note: ${bank.ifscNote}.</p>
        </article>
      `
      )
      .join("");

    const receiptListHtml = CONFIG.receiptRequirements
      .map((item) => `<li>${item}</li>`)
      .join("");

    mount.innerHTML = `
      <div class="payment-desk" data-payment-mode="${CONFIG.mode}">
        <div class="payment-desk__grid">
          <!-- Column A: Official Razorpay Online Payment -->
          <div class="payment-panel payment-panel--gateway">
            <div class="payment-panel__header">
              <div class="payment-panel__step-row">
                <span class="payment-panel__step">Channel 01 &middot; Online Gateway</span>
                <span class="payment-panel__channel-icon">${icon("credit-card", 18)}</span>
              </div>
              <h3 class="payment-panel__title">Pay Fees Online via Razorpay</h3>
              <p class="payment-panel__desc">
                Complete tuition, examination, or registration fee payments securely on the official TIMS India Razorpay hosted checkout page via UPI, NetBanking, Debit, or Credit Card.
              </p>
            </div>

            <div class="payment-security-note">
              <span class="payment-security-note__icon">${icon("shield-check", 18)}</span>
              <div>
                <strong>Verified Gateway Security:</strong> Transactions are processed directly on Razorpay&rsquo;s official hosted page. No card numbers, UPI PINs, or payment secrets are handled or stored in this browser.
              </div>
            </div>

            <div class="payment-panel__cta-group">
              <a
                href="${CONFIG.hostedGateway.paymentPageUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--secondary"
                data-razorpay-launch
              >
                <span>${CONFIG.hostedGateway.label}</span>
                ${icon("external-link", 15)}
              </a>
              <a href="${CONFIG.bankDetailsPageUrl}" class="btn btn--outline">
                View Bank Details Page
              </a>
            </div>

            <div class="pay-status" data-payment-status aria-live="polite"></div>
          </div>

          <!-- Column B: Authorized RTGS / NEFT Bank Transfer -->
          <div class="payment-panel payment-panel--banks">
            <div class="payment-panel__header">
              <div class="payment-panel__step-row">
                <span class="payment-panel__step">Channel 02 &middot; Direct Bank Transfer</span>
                <span class="payment-panel__channel-icon">${icon("landmark", 18)}</span>
              </div>
              <h3 class="payment-panel__title">Authorized TIMS India Bank Accounts</h3>
              <p class="payment-panel__desc">
                Transfer fees via RTGS or NEFT to either authorized institute account below.
              </p>
            </div>

            <div class="bank-cards-grid">
              ${bankCardsHtml}
            </div>

            <div class="payment-checklist">
              <h4 class="payment-checklist__title">
                ${icon("mail", 16)}
                <span>Mandatory Post-Transfer Confirmation</span>
              </h4>
              <p class="payment-checklist__intro">
                After transferring fees online, email the following details to
                <a href="mailto:${CONFIG.confirmationEmail}"><strong>${CONFIG.confirmationEmail}</strong></a>:
              </p>
              <ul class="payment-checklist__list">
                ${receiptListHtml}
              </ul>
            </div>

            <p class="payment-verification-note">
              Bank details are preserved verbatim from TIMS India&rsquo;s published institutional records and remain subject to final confirmation with the TIMS Accounts Desk prior to remittance.
            </p>
          </div>
        </div>
      </div>
    `;

    const statusMount = mount.querySelector("[data-payment-status]");
    if (StatusView) {
      StatusView.render(statusMount, "idle");
    }

    const launchBtn = mount.querySelector("[data-razorpay-launch]");
    if (launchBtn && StatusView) {
      launchBtn.addEventListener("click", () => {
        StatusView.render(statusMount, "redirecting");
      });
    }

    mount.querySelectorAll("[data-pay-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-pay-copy");
        const label = btn.getAttribute("data-copy-label") || "Value";
        if (!value) return;

        const onSuccess = () => {
          const textSpan = btn.querySelector(".copy-btn__text");
          const iconSpan = btn.querySelector(".copy-btn__icon");
          const prevText = textSpan ? textSpan.textContent : "Copy";
          btn.classList.add("is-copied");
          if (textSpan) textSpan.textContent = "Copied";
          if (iconSpan) iconSpan.innerHTML = icon("check", 13);
          if (StatusView) {
            StatusView.render(
              statusMount,
              "copied",
              `${label} (${value}) copied to your clipboard.`
            );
          }
          setTimeout(() => {
            btn.classList.remove("is-copied");
            if (textSpan) textSpan.textContent = prevText;
            if (iconSpan) iconSpan.innerHTML = icon("copy", 13);
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(onSuccess).catch(() => {
            if (StatusView) StatusView.render(statusMount, "error");
          });
        } else if (StatusView) {
          StatusView.render(statusMount, "error");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('[data-component="payment-hub"]').forEach(renderPaymentHub);
  });
})();
