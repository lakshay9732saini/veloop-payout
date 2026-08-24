// ─────────────────────────────────────────────
// VELOOP Rewards – Payout Configuration Data
// Replace API_VALUE markers with real backend
// values once backend integration is available.
// ─────────────────────────────────────────────

export const PAYOUT_METHODS = {
  upi: {
    id: "upi",
    label: "UPI",
    shortLabel: "UPI",
    description: "Instant cash via UPI",
    longDescription:
      "Redeem your earned VEs for real cash delivered directly to your UPI ID.",
    accentColor: "#7C3AED",
    gradientFrom: "#7C3AED",
    gradientTo: "#4F46E5",
    icon: "upi",
    inputType: "upi",
    inputLabel: "UPI ID",
    inputPlaceholder: "username@upi",
    inputHint:
      "Accepted formats: username@upi, username@okaxis, username@ybl, username@paytm, etc.",
    options: [
      {
        id: "upi-10",
        amount: 10,
        currency: "₹",
        label: "₹10 Cash",
        description: "Instant UPI transfer",
        requiredVEs: 2400,
        processingTime: "Within 24 hours",
        featured: false,
      },
      {
        id: "upi-25",
        amount: 25,
        currency: "₹",
        label: "₹25 Cash",
        description: "Instant UPI transfer",
        requiredVEs: 5800,
        processingTime: "Within 24 hours",
        featured: true,
      },
      {
        id: "upi-50",
        amount: 50,
        currency: "₹",
        label: "₹50 Cash",
        description: "Instant UPI transfer",
        requiredVEs: 11000,
        processingTime: "Within 24 hours",
        featured: false,
      },
      {
        id: "upi-100",
        amount: 100,
        currency: "₹",
        label: "₹100 Cash",
        description: "Instant UPI transfer",
        requiredVEs: 21000,
        processingTime: "Within 24 hours",
        featured: false,
      },
    ],
  },

  amazon: {
    id: "amazon",
    label: "Amazon",
    shortLabel: "Amazon",
    description: "Amazon Pay Gift Cards",
    longDescription:
      "Redeem your earned VEs for Amazon Pay Gift Cards sent directly to your email.",
    accentColor: "#FF9900",
    gradientFrom: "#FF9900",
    gradientTo: "#FF6B00",
    icon: "amazon",
    inputType: "email",
    inputLabel: "Email Address",
    inputPlaceholder: "your@email.com",
    inputHint:
      "Your Amazon Gift Card will be delivered to this email address.",
    options: [
      {
        id: "amazon-10",
        amount: 10,
        currency: "₹",
        label: "₹10 Amazon Gift Card",
        description: "Amazon Pay Gift Card",
        requiredVEs: 2500,
        processingTime: "Within 48 hours",
        featured: false,
      },
      {
        id: "amazon-25",
        amount: 25,
        currency: "₹",
        label: "₹25 Amazon Gift Card",
        description: "Amazon Pay Gift Card",
        requiredVEs: 6000,
        processingTime: "Within 48 hours",
        featured: true,
      },
      {
        id: "amazon-50",
        amount: 50,
        currency: "₹",
        label: "₹50 Amazon Gift Card",
        description: "Amazon Pay Gift Card",
        requiredVEs: 11500,
        processingTime: "Within 48 hours",
        featured: false,
      },
      {
        id: "amazon-100",
        amount: 100,
        currency: "₹",
        label: "₹100 Amazon Gift Card",
        description: "Amazon Pay Gift Card",
        requiredVEs: 22000,
        processingTime: "Within 48 hours",
        featured: false,
      },
    ],
  },

  googlePlay: {
    id: "googlePlay",
    label: "Google Play",
    shortLabel: "Play",
    description: "Google Play Gift Cards",
    longDescription:
      "Redeem your earned VEs for Google Play Gift Cards sent directly to your email.",
    accentColor: "#34A853",
    gradientFrom: "#34A853",
    gradientTo: "#0F9D58",
    icon: "googlePlay",
    inputType: "email",
    inputLabel: "Email Address",
    inputPlaceholder: "your@email.com",
    inputHint:
      "Your Google Play Gift Card will be delivered to this email address.",
    options: [
      {
        id: "gplay-10",
        amount: 10,
        currency: "₹",
        label: "₹10 Google Play Card",
        description: "Google Play Gift Card",
        requiredVEs: 2500,
        processingTime: "Within 48 hours",
        featured: false,
      },
      {
        id: "gplay-25",
        amount: 25,
        currency: "₹",
        label: "₹25 Google Play Card",
        description: "Google Play Gift Card",
        requiredVEs: 6000,
        processingTime: "Within 48 hours",
        featured: true,
      },
      {
        id: "gplay-50",
        amount: 50,
        currency: "₹",
        label: "₹50 Google Play Card",
        description: "Google Play Gift Card",
        requiredVEs: 11500,
        processingTime: "Within 48 hours",
        featured: false,
      },
      {
        id: "gplay-100",
        amount: 100,
        currency: "₹",
        label: "₹100 Google Play Card",
        description: "Google Play Gift Card",
        requiredVEs: 22000,
        processingTime: "Within 48 hours",
        featured: false,
      },
    ],
  },
};

// FAQ data – shared across all methods
export const FAQ_DATA = [
  {
    id: "faq-1",
    question: "How many VEs do I need to redeem?",
    answer:
      "The required VEs depend on the selected reward and payout method. Each reward option clearly shows the exact VE cost before you confirm. Check the reward cards on this page for current requirements.",
  },
  {
    id: "faq-2",
    question: "Can I change my payout details after submitting?",
    answer:
      "Please ensure your payout details (UPI ID or email address) are correct before confirming, as changes may not be possible once a redemption request is submitted. Contact support if you need assistance.",
  },
  {
    id: "faq-3",
    question: "How long does redemption take?",
    answer:
      "UPI payouts are typically processed within 24 hours. Amazon and Google Play Gift Cards are typically delivered within 48 hours to the provided email address. Processing times may vary.",
  },
  {
    id: "faq-4",
    question: "What happens after I confirm my redemption?",
    answer:
      "Once confirmed, your VEs are deducted and a redemption request is submitted for processing. You will receive a reference ID. For gift cards, the card is delivered to your registered email once processed.",
  },
  {
    id: "faq-5",
    question: "Can I cancel a redemption?",
    answer:
      "Redemption requests, once confirmed, may not be cancellable. Please review all details carefully in the confirmation step before submitting. Contact VELOOP Rewards support for assistance with submitted requests.",
  },
  {
    id: "faq-6",
    question: "Is my payout information secure?",
    answer:
      "Yes. Your UPI ID and email details are used solely for processing your redemption request. VELOOP Rewards does not share your payout information with third parties outside of what is necessary to fulfill your redemption.",
  },
];

// Trust points displayed near the redeem CTA
export const TRUST_POINTS = [
  { icon: "shield", text: "Transparent VE requirements" },
  { icon: "lock", text: "Secure payout details" },
  { icon: "check-circle", text: "Clear redemption status" },
  { icon: "eye", text: "Confirmation before submission" },
];

// Before You Redeem checklist
export const REDEEM_CHECKLIST = [
  "Check your available VEs.",
  "Select the desired reward.",
  "Verify your payout details.",
  "Review the final VE deduction.",
  "Confirm the redemption.",
];
