/*
  =========================================================
  UNIVERSAL HUB — QUICK CONFIG
  Edit this file to customize the whole website.
  Save and refresh your browser to see changes.
  =========================================================
*/

const CONFIG = {
  // --- Brand basics ---
  businessName: "Luna & Co.",
  category: "Cafe & Bakery", // e.g. restaurant, plumber, tutor, freelancer, shop, clinic
  tagline: "Fresh bakes. Warm vibes. Every day.",
  description:
    "A cozy neighborhood spot serving handcrafted coffee, fresh pastries, and wholesome bites. Drop in, pick up, or order ahead — we make every moment a little sweeter.",

  // --- Theme (any CSS color works: hex, rgb, hsl, or a named color) ---
  themeColor: "#7C5C3E",

  // --- Primary action button (shown in hero and sticky bottom bar) ---
  primaryActionLabel: "Order on WhatsApp",
  whatsappNumber: "15551234567", // International format, no + sign, no spaces
  whatsappMessage: "Hi! I'd like to place an order.",

  // --- Contact details ---
  phoneNumber: "+1 (555) 123-4567",
  email: "hello@lunaco.example",
  address: "123 Market Street, Springfield, CA 94000",
  mapLink: "https://maps.google.com/?q=123+Market+Street+Springfield+CA+94000", // Google Maps link or directions URL
  workingHours: "Mon–Sat: 7:00 AM – 6:00 PM · Sun: 8:00 AM – 2:00 PM",

  // --- Services / Menu / Packages / Portfolio ---
  // Use this for anything you offer. "price" is optional (leave "" to hide).
  services: [
    {
      name: "Signature Coffee",
      price: "From $4",
      description: "Single-origin espresso drinks made to order, hot or iced."
    },
    {
      name: "Fresh Pastries",
      price: "From $3",
      description: "Buttery croissants, muffins, and seasonal specials baked daily."
    },
    {
      name: "Breakfast & Brunch",
      price: "$10–$16",
      description: "Hearty bowls, toasties, and wholesome plates to start your day."
    },
    {
      name: "Custom Cakes",
      price: "On request",
      description: "Made-to-order cakes for birthdays, events, and celebrations."
    },
    {
      name: "Catering Trays",
      price: "From $45",
      description: "Coffee and pastry spreads for meetings and gatherings."
    },
    {
      name: "Gift Boxes",
      price: "$25+",
      description: "Curated treats packaged beautifully for someone special."
    }
  ],

  // --- Gallery (optional) ---
  // Add image URLs. Leave the array empty [] to hide this section.
  galleryImages: [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80&auto=format&fit=crop"
  ],

  // --- Reviews (optional) ---
  // Add customer reviews. Leave the array empty [] to hide this section.
  reviews: [
    {
      name: "Sarah M.",
      text: "The best croissants in town. The coffee is always perfect and the staff are so friendly!",
      rating: 5
    },
    {
      name: "James R.",
      text: "Ordered a custom cake for my daughter's birthday — it was stunning and delicious.",
      rating: 5
    },
    {
      name: "Priya K.",
      text: "My go-to morning spot. Cozy atmosphere and everything tastes homemade.",
      rating: 5
    }
  ],

  // --- Social links (optional) ---
  // Leave any value as "" to hide that icon/link.
  socialLinks: {
    instagram: "https://instagram.com/yourbusiness",
    facebook: "https://facebook.com/yourbusiness",
    tiktok: "https://tiktok.com/@yourbusiness",
    website: "https://yourbusiness.example"
  }
};
