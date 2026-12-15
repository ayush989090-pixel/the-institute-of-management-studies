/**
 * TIMS INDIA — PAYMENT CONFIGURATION (NON-SENSITIVE PUBLIC CONFIG ONLY)
 * Security rule: Never place Razorpay Secret Keys, webhook secrets, or
 * private backend credentials in frontend JavaScript or HTML.
 */
(function () {
  "use strict";

  window.TIMS_PAYMENT_CONFIG = Object.freeze({
    /**
     * Active checkout mode:
     * - "hosted_link": Uses official Razorpay Hosted Payment Page (current static phase)
     * - "server_api": Future PHP / Node.js backend order creation + HMAC signature verification
     */
    mode: "hosted_link",

    hostedGateway: Object.freeze({
      provider: "Razorpay",
      paymentPageUrl: "https://rzp.io/l/cust_FeesPayment",
      label: "Proceed to Official Razorpay Fee Portal",
    }),

    /**
     * Future backend API contract (for independent PHP or Node.js deployment).
     * Backend handles: server-side order creation, HMAC signature verification,
     * server-side payment status lookup, webhook signature validation, and
     * idempotent transaction persistence.
     */
    apiContract: Object.freeze({
      baseUrl: "/api/payments",
      endpoints: Object.freeze({
        createOrder: "/api/payments/create-order",
        verifyPayment: "/api/payments/verify",
        paymentStatus: "/api/payments/status",
      }),
    }),

    confirmationEmail: "admission@timsindia.com",
    bankDetailsPageUrl: "/bank-details/",
    checkoutPageUrl: "/checkout/",

    receiptRequirements: Object.freeze([
      "Transaction reference / UTR number",
      "Payment confirmation screenshot or receipt",
      "Exact date of transfer",
      "Student's full name, enrolled course, and academic year",
    ]),

    banks: Object.freeze([
      Object.freeze({
        id: "federal-bank",
        bankName: "Federal Bank",
        branch: "Kothrud, Pune",
        accountHolder: "THE INSTITUTE OF MANAGEMENT STUDIES",
        accountNumber: "15000200014283",
        ifsc: "FDRL0001500",
        ifscNote: "Numeric zero (0), not alphabet O",
      }),
      Object.freeze({
        id: "au-bank",
        bankName: "AU Small Finance Bank",
        branch: "Kothrud, Pune",
        accountHolder: "THE INSTITUTE OF MANAGEMENT STUDIES",
        accountNumber: "2402251756268013",
        ifsc: "AUBL0002517",
        ifscNote: "Numeric zero (0), not alphabet O",
      }),
    ]),
  });
})();
