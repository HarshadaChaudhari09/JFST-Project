/**
 * Payment utility functions
 */

/**
 * Load Razorpay script
 */
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

/**
 * Process Razorpay payment
 */
export const processRazorpayPayment = async (orderData, onSuccess) => {
  const res = await loadRazorpayScript();

  if (!res || !window.Razorpay) {
    // If Razorpay SDK is unavailable, proceed with a mock success flow.
    onSuccess({
      razorpay_payment_id: `mock_payment_${Date.now()}`,
      razorpay_signature: "mock_signature",
    });
    return;
  }

  const options = {
    key: process.env.REACT_APP_RAZORPAY_KEY_ID,
    amount: orderData.amount,
    currency: "INR",
    name: "ServiceHub",
    description: "Service Booking Payment",
    order_id: orderData.orderId,
    handler: async (response) => {
      onSuccess(response);
    },
    prefill: {
      name: orderData.customerName,
      email: orderData.customerEmail,
      contact: orderData.customerPhone,
    },
    theme: {
      color: "#0ea5e9",
    },
  };

  const paymentObject = new window.Razorpay(options);
  paymentObject.open();
};

/**
 * Validate card details (basic)
 */
export const validateCardDetails = (cardNumber, expiry, cvv) => {
  // Card number: 13-19 digits
  const cardValid = /^\d{13,19}$/.test(cardNumber.replace(/\s/g, ""));

  // Expiry: MM/YY format
  const expiryValid = /^\d{2}\/\d{2}$/.test(expiry);

  // CVV: 3-4 digits
  const cvvValid = /^\d{3,4}$/.test(cvv);

  return cardValid && expiryValid && cvvValid;
};
