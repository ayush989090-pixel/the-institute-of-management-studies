/**
 * TIMS INDIA — MODULAR FEE PAYMENT UI RENDERER
 * Cleanly separates UI rendering from payment configuration, API client, and status view.
 */
(function () {
  "use strict";

  const CONFIG = window.TIMS_PAYMENT_CONFIG;
  const StatusView = window.TimsPaymentStatusView;

  const ICONS = {
    external:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    shield:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>',
    copy:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
  };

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
                  ${ICONS.copy}
                  <span>Copy</span>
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
                  ${ICONS.copy}
                  <span>Copy</span>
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
              <span class="payment-panel__step">Channel 01 &middot; Online Gateway</span>
              <h3 class="payment-panel__title">Pay Fees Online via Razorpay</h3>
              <p class="payment-panel__desc">
                Complete tuition, examination, or registration fee payments securely on the official TIMS India Razorpay hosted checkout page via UPI, NetBanking, Debit, or Credit Card.
              </p>
            </div>

            <div class="payment-security-note">
              <span class="payment-security-note__icon">${ICONS.shield}</span>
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
                ${ICONS.external}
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
              <span class="payment-panel__step">Channel 02 &middot; Direct Bank Transfer</span>
              <h3 class="payment-panel__title">Authorized TIMS India Bank Accounts</h3>
              <p class="payment-panel__desc">
                Transfer fees via RTGS or NEFT to either authorized institute account below.
              </p>
            </div>

            <div class="bank-cards-grid">
              ${bankCardsHtml}
            </div>

            <div class="payment-checklist">
              <h4 class="payment-checklist__title">Mandatory Post-Transfer Confirmation</h4>
              <p class="payment-checklist__intro">
                After transferring fees online, email the following details to
                <a href="mailto:${CONFIG.confirmationEmail}"><strong>${CONFIG.confirmationEmail}</strong></a>:
              </p>
              <ul class="payment-checklist__list">
                ${receiptListHtml}
              </ul>
            </div>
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
          const textSpan = btn.querySelector("span");
          const prev = textSpan ? textSpan.textContent : "Copy";
          if (textSpan) textSpan.textContent = "Copied";
          if (StatusView) {
            StatusView.render(
              statusMount,
              "copied",
              `${label} (${value}) copied to your clipboard.`
            );
          }
          setTimeout(() => {
            if (textSpan) textSpan.textContent = prev;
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
