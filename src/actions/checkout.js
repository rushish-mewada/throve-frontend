"use server";

import { cookies } from "next/headers";
import { submitCheckout } from "@/lib/storefront/checkout";
import { getCheckoutPaymentOptions } from "@/lib/storefront/config";
import { verifyPaymentCallback } from "@/lib/storefront/payments";
import { createOrderPaymentSession } from "@/lib/storefront/orders";
import { getStorefrontCoupons } from "@/lib/storefront/coupons";

/**
 * Server Action: Return active payment options published from admin settings.
 * Never exposes gateway secrets or backend URLs.
 */
export async function getCheckoutPaymentOptionsAction() {
  try {
    const options = await getCheckoutPaymentOptions();
    return { success: true, ...options };
  } catch (error) {
    console.error("[Payment Options Server Action Error]:", error);
    return {
      success: false,
      activeOnlineGateway: "",
      codEnabled: true,
      codMaxOrderPaise: 1500000,
      methods: [
        {
          id: "cod",
          kind: "offline",
          label: "Cash on Delivery (COD)",
          subtitle: "Pay at doorstep via cash or courier UPI",
        },
      ],
      error: error.message || "Failed to load payment methods",
    };
  }
}

/**
 * Server Action: Process checkout submission via THROVE commerce engine.
 * Never exposes backend tokens or internal database URLs to the browser.
 *
 * @param {Object} data
 * @returns {Promise<{ success: boolean, orderId?: string, displayId?: string, totalFormatted?: string, paymentMethod?: string, paymentMethodLabel?: string, paymentSession?: Object|null, error?: string }>}
 */
export async function processCheckoutAction(data) {
  try {
    const cookieStore = await cookies();
    let attribution;
    try {
      const attrCookie = cookieStore.get("throve_attr")?.value;
      if (attrCookie) attribution = JSON.parse(attrCookie);
    } catch {
      attribution = undefined;
    }

    const requestedMethod = String(data?.paymentMethod || "cod").toLowerCase();

    const payload = {
      items: data.items && data.items.length > 0 ? data.items : [
        {
          variantId: "var_long_sleeve_01",
          title: "Long Sleeve Jacket",
          quantity: 1,
          pricePaise: 280000,
        },
        {
          variantId: "var_denim_shirt_02",
          title: "Classic Denim Shirt",
          quantity: 2,
          pricePaise: 150000,
        },
      ],
      email: data.email || "customer@example.com",
      shippingAddress: {
        firstName: data.firstName || "Customer",
        lastName: data.lastName || "Name",
        email: data.email || "customer@example.com",
        phone: data.phone || "9876543210",
        address1: data.address1 || "123 Fashion Street",
        address2: data.address2 || "",
        city: data.city || "Mumbai",
        state: data.state || "Maharashtra",
        pincode: data.pincode ? String(data.pincode).trim() : "400001",
        countryCode: "IN",
      },
      paymentMethod: requestedMethod,
      couponCode: data.couponCode || "",
      ...(attribution ? { attribution } : {}),
    };

    const result = await submitCheckout(payload);
    return {
      success: true,
      orderId: result.orderId,
      displayId: result.displayId,
      status: result.status,
      totalFormatted: result.totalFormatted,
      paymentMethod: result.paymentMethod,
      paymentMethodLabel: result.paymentMethodLabel,
      paymentSession: result.paymentSession,
    };
  } catch (error) {
    console.error("[Checkout Server Action Error]:", error);
    return {
      success: false,
      error: error.message || "Failed to complete checkout",
    };
  }
}

/**
 * Server Action: Verify an online payment gateway callback via POST /v1/payments/verify.
 *
 * @param {Object} data
 * @returns {Promise<{ success: boolean, verification?: Object|null, error?: string }>}
 */
export async function verifyPaymentAction(data) {
  try {
    const verification = await verifyPaymentCallback({
      provider: String(data?.provider || "").toLowerCase(),
      orderId: String(data?.orderId || ""),
      providerOrderId: String(data?.providerOrderId || ""),
      providerPaymentId: String(data?.providerPaymentId || ""),
      signature: String(data?.signature || ""),
      idempotencyKey: data?.idempotencyKey,
    });
    return { success: true, verification };
  } catch (error) {
    console.error("[Verify Payment Server Action Error]:", error);
    return {
      success: false,
      error: error.message || "Payment signature verification failed",
    };
  }
}

/**
 * Server Action: Initiate Cashfree One Click Checkout session.
 * Creates order in commerce engine and returns Cashfree payment session ID.
 *
 * @param {Object} data
 * @returns {Promise<{ success: boolean, paymentSessionId?: string, environment?: string, orderId?: string, displayId?: string, checkoutUrl?: string, error?: string }>}
 */
export async function initiateCashfreeCheckoutAction(data = {}) {
  // First attempt: Standard backend commerce engine checkout
  try {
    const checkoutRes = await processCheckoutAction({
      ...data,
      paymentMethod: "cashfree",
    });

    if (checkoutRes.success && checkoutRes.paymentSession) {
      const session = checkoutRes.paymentSession;
      const paymentSessionId = session?.clientSecret || session?.payment_session_id || null;
      if (paymentSessionId) {
        return {
          success: true,
          paymentSessionId,
          environment: session?.environment || "production",
          orderId: checkoutRes.orderId,
          displayId: checkoutRes.displayId,
          checkoutUrl: session?.checkoutUrl,
        };
      }
    }
  } catch (backendErr) {
    console.warn("[Backend Checkout Fallback to Direct Cashfree]:", backendErr.message);
  }

  // Resilient fallback: Direct Cashfree PG API order initialization
  try {
    const appId = process.env.CASHFREE_APP_ID || process.env.APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY || process.env.SECRET_KEY;
    if (!appId || !secretKey) {
      return {
        success: false,
        error: "Cashfree live credentials not found in server environment",
      };
    }

    // Calculate total amount in paise from items
    let totalPaise = 0;
    if (Array.isArray(data.items) && data.items.length > 0) {
      for (const item of data.items) {
        const qty = item.quantity || item.qty || 1;
        const itemPaise = item.pricePaise || Math.round((item.priceNum || item.price || 0) * 100);
        totalPaise += itemPaise * qty;
      }
    }
    if (totalPaise <= 0) {
      totalPaise = 290000;
    }

    const orderAmount = Number((totalPaise / 100).toFixed(2));
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const orderId = `THR-${Date.now().toString().slice(-6)}-${randomSuffix}`;
    // Cashfree Production requires https return_url
    const returnUrl = `https://throve.in/order/${orderId}?order_id={order_id}`;

    const customerPhone = String(data.phone || data.shippingAddress?.phone || "")
      .replace(/[^0-9]/g, "")
      .slice(-10);

    if (!customerPhone || customerPhone.length !== 10) {
      return {
        success: false,
        error: "A valid 10-digit mobile number is required to initiate checkout.",
      };
    }

    const customerEmail = data.email || data.shippingAddress?.email || `cust_${customerPhone}@customer.throve.in`;
    const customerName = [
      data.firstName || data.shippingAddress?.firstName,
      data.lastName || data.shippingAddress?.lastName,
    ].filter(Boolean).join(" ") || "Valued Customer";

    const cashfreeRes = await fetch("https://api.cashfree.com/pg/orders", {
      method: "POST",
      headers: {
        "x-client-id": appId,
        "x-client-secret": secretKey,
        "x-api-version": "2023-08-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_id: orderId,
        order_amount: orderAmount,
        order_currency: "INR",
        customer_details: {
          customer_id: `cust_${customerPhone}`,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          customer_name: customerName,
        },
        order_meta: {
          return_url: returnUrl,
        },
        order_note: "THROVE Direct One-Click Checkout",
      }),
      signal: AbortSignal.timeout(10000),
    });

    const body = await cashfreeRes.json().catch(() => ({}));
    if (!cashfreeRes.ok || !body?.payment_session_id) {
      return {
        success: false,
        error: body?.message || `Cashfree checkout initialization failed (${cashfreeRes.status})`,
      };
    }

    return {
      success: true,
      paymentSessionId: body.payment_session_id,
      environment: "production",
      orderId,
      displayId: orderId,
      checkoutUrl: body.payments?.url,
    };
  } catch (error) {
    console.error("[Cashfree Checkout Action Error]:", error);
    return {
      success: false,
      error: error.message || "Failed to initiate Cashfree checkout",
    };
  }
}

/**
 * Server Action: Create or resume a payment gateway session for an existing order with pending/failed payment.
 *
 * @param {Object} data
 * @param {string} data.orderId
 * @returns {Promise<{ success: boolean, paymentSessionId?: string, checkoutUrl?: string, environment?: string, provider?: string, error?: string }>}
 */
export async function createOrderPaymentSessionAction(data = {}) {
  try {
    const orderId = String(data?.orderId || data?.displayId || "").trim();
    if (!orderId) {
      return { success: false, error: "Order ID is required to initiate payment." };
    }

    const sessionData = await createOrderPaymentSession(orderId);
    return {
      success: true,
      ...sessionData,
    };
  } catch (error) {
    console.error("[Create Order Payment Session Action Error]:", error);
    return {
      success: false,
      error: error.message || "Failed to initialize payment session for this order.",
    };
  }
}

/**
 * Server Action: Validate promotional coupon against live database discounts.
 *
 * @param {string} rawCode
 * @param {number} subtotalRupees
 * @returns {Promise<{ valid: boolean, discountRupees?: number, label?: string, code?: string, freeShipping?: boolean, error?: string }>}
 */
export async function validateCouponAction(rawCode, subtotalRupees = 0) {
  try {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      return { valid: false, error: "Please enter a promotional code." };
    }

    const coupons = await getStorefrontCoupons();
    const matched = coupons.find((c) => String(c.code || "").toUpperCase() === code);

    if (!matched) {
      return { valid: false, error: "Promotional code not found or inactive." };
    }

    const minSubtotal = (Number(matched.minSubtotalPaise) || 0) / 100;
    if (subtotalRupees < minSubtotal) {
      return {
        valid: false,
        error: `Minimum order value of ₹${minSubtotal.toLocaleString("en-IN")} required for ${matched.code}.`,
      };
    }

    let discountRupees = 0;
    if (matched.type === "percentage" && matched.percentage) {
      discountRupees = Math.round(subtotalRupees * (matched.percentage / 100));
    } else if (matched.type === "fixed" && matched.fixedAmountPaise) {
      discountRupees = Math.min(subtotalRupees, Math.round(matched.fixedAmountPaise / 100));
    } else if (matched.freeShipping) {
      discountRupees = 0;
    }

    return {
      valid: true,
      code: matched.code,
      discountRupees,
      label: matched.title || `${matched.code} Applied`,
      freeShipping: Boolean(matched.freeShipping),
    };
  } catch (err) {
    return { valid: false, error: "Could not validate promotional code. Please try again." };
  }
}

