/**
 * TIMS INDIA — PAYMENT API CLIENT INTERFACE
 * Decoupled client adapter prepared for future server-side Razorpay APIs
 * (PHP or Node.js). Never fakes payment success or stores sensitive data
 * in localStorage or sessionStorage.
 */
(function () {
  "use strict";

  function generateIdempotencyKey() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "tims-" + Date.now() + "-" + Math.random().toString(36).slice(2, 12);
  }

  class TimsPaymentApiClient {
    constructor(config) {
      this.config = config || window.TIMS_PAYMENT_CONFIG;
    }

    isServerApiEnabled() {
      return Boolean(this.config && this.config.mode === "server_api");
    }

    /**
     * Future server-side order creation (POST /api/payments/create-order)
     * Uses an Idempotency-Key header so retries never create duplicate orders.
     */
    async createOrder(orderRequest) {
      if (!this.isServerApiEnabled()) {
        return {
          ok: false,
          code: "HOSTED_MODE_ACTIVE",
          message:
            "Direct API checkout is scheduled for a future backend phase. Please use the official Razorpay hosted fee portal.",
        };
      }

      const idempotencyKey = generateIdempotencyKey();
      const response = await fetch(this.config.apiContract.endpoints.createOrder, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        credentials: "same-origin",
        body: JSON.stringify(orderRequest),
      });

      if (!response.ok) {
        return {
          ok: false,
          code: "ORDER_CREATE_FAILED",
          message: "Unable to initialize payment order. Please try again or contact admissions.",
        };
      }

      return { ok: true, data: await response.json() };
    }

    /**
     * Future server-side HMAC signature verification (POST /api/payments/verify)
     */
    async verifyPayment(verificationPayload) {
      if (!this.isServerApiEnabled()) {
        return {
          ok: false,
          code: "HOSTED_MODE_ACTIVE",
          message: "Server-side signature verification requires the backend API phase.",
        };
      }

      const response = await fetch(this.config.apiContract.endpoints.verifyPayment, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(verificationPayload),
      });

      if (!response.ok) {
        return {
          ok: false,
          code: "VERIFICATION_FAILED",
          message:
            "Payment verification could not be confirmed automatically. Please email your receipt to " +
            this.config.confirmationEmail +
            ".",
        };
      }

      return { ok: true, data: await response.json() };
    }

    /**
     * Future server-side payment status lookup (GET /api/payments/status/:orderId)
     */
    async getPaymentStatus(orderId) {
      if (!this.isServerApiEnabled() || !orderId) {
        return {
          ok: false,
          code: "HOSTED_MODE_ACTIVE",
          message: "Payment status API is enabled when backend integration is active.",
        };
      }

      const url =
        this.config.apiContract.endpoints.paymentStatus +
        "/" +
        encodeURIComponent(orderId);
      const response = await fetch(url, { credentials: "same-origin" });

      if (!response.ok) {
        return {
          ok: false,
          code: "STATUS_LOOKUP_FAILED",
          message: "Could not retrieve payment status at this time.",
        };
      }

      return { ok: true, data: await response.json() };
    }
  }

  window.TimsPaymentApiClient = TimsPaymentApiClient;
})();
