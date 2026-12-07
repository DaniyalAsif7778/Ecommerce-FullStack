import type { FAQItem, InformationPageData } from "@/types/content";

export const informationPages: Record<
  "privacy" | "terms",
  InformationPageData
> = {
  privacy: {
    title: "Privacy Policy",
    introduction:
      "This storefront is a front-end prototype. It does not send account, payment, or contact form details to a service.",
    sections: [
      {
        heading: "Information in this preview",
        body: "Form entries are used only to demonstrate the interface. Cart and wishlist changes remain in client-side app state.",
      },
      {
        heading: "External services",
        body: "Checkout, account access, subscriptions, and contact messages are not connected to external services.",
      },
      {
        heading: "Questions",
        body: "For questions about the storefront preview, use the contact page.",
      },
    ],
  },
  terms: {
    title: "Terms Of Use",
    introduction:
      "This site is a UI demonstration for browsing a sample product catalog.",
    sections: [
      {
        heading: "Product previews",
        body: "Product names, prices, availability, and cart contents are sample interface data and do not represent a real offer.",
      },
      {
        heading: "Checkout preview",
        body: "Submitting the checkout form only displays a local confirmation. It does not create an order or process a payment.",
      },
      {
        heading: "Using the interface",
        body: "You can explore the routes and test the local controls without creating an account.",
      },
    ],
  },
};

export const faqItems: FAQItem[] = [
  {
    question: "Can I place an order?",
    answer: "Checkout is a UI preview. It does not submit an order or payment.",
  },
  {
    question: "Does my cart stay after I refresh?",
    answer:
      "Cart and wishlist use in-memory client state and reset when the app is refreshed.",
  },
  {
    question: "How can I find a product?",
    answer:
      "Use the search field in the header or choose a category on the Explore page.",
  },
  {
    question: "How do I contact the store?",
    answer:
      "Use the Contact page form. It shows a local preview confirmation and does not send a message.",
  },
];
