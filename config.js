/*
  =========================================================
  UNIVERSAL HUB — QUICK CONFIG
  Edit this file to customize the whole website.
  Save and refresh your browser to see changes.
  =========================================================
*/

const CONFIG = {
  // --- Brand basics ---
  businessName: "Apex Home & Auto Care",
  category: "Trusted Local Specialists", // e.g. restaurant, plumber, tutor, freelancer, shop, clinic
  tagline: "Fast, reliable service you can book on WhatsApp in 30 seconds.",
  description:
    "5-star rated local team. Upfront pricing, same-day availability, and friendly experts who treat your home and vehicle like their own.",

  // --- Theme (any CSS color works: hex, rgb, hsl, or a named color) ---
  themeColor: "#8B5E3C",

  // --- Primary action button (shown in hero and sticky bottom bar) ---
  primaryActionLabel: "Book on WhatsApp",
  whatsappNumber: "15551234567", // International format, no + sign, no spaces
  whatsappMessage: "Hi, I'd like to book a service.",

  // --- Contact details ---
  phoneNumber: "+1 555 123 4567",
  email: "hello@apexcare.example",
  address: "123 Main Street, Your City",
  mapLink: "https://maps.google.com/?q=123+Main+Street+Your+City", // Google Maps link or directions URL
  workingHours: "Mon–Sat: 8:00 AM – 8:00 PM · Sun: Emergency only",

  // --- Services / Menu / Packages / Portfolio ---
  // Use this for anything you offer. "price" is optional (leave "" to hide).
  services: [
    {
      name: "Standard Visit",
      price: "$49",
      description: "A thorough on-site visit for routine home or vehicle care, handled by a vetted local pro."
    },
    {
      name: "Deep Clean",
      price: "$99",
      description: "Top-to-bottom detailing that leaves your space or car spotless, fresh, and ready to enjoy."
    },
    {
      name: "Emergency Callout",
      price: "$79",
      description: "Fast same-day response when you need urgent help. We show up on time and fix it right."
    },
    {
      name: "Maintenance Plan",
      price: "$129",
      description: "Scheduled upkeep to prevent costly problems and keep everything running smoothly year-round."
    },
    {
      name: "Inspection",
      price: "$39",
      description: "A detailed checkup with honest recommendations and clear, upfront pricing before any work begins."
    },
    {
      name: "Premium Package",
      price: "$199",
      description: "Our complete care bundle combining deep cleaning, inspection, and priority scheduling for total peace of mind."
    }
  ],

  // --- Gallery (optional) ---
  // Add image URLs. Leave the array empty [] to hide this section.
  galleryImages: [
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556911220-bffba0dcb6e7?w=800&q=80&auto=format&fit=crop"
  ],

  // --- Reviews (optional) ---
  // Add customer reviews. Leave the array empty [] to hide this section.
  reviews: [
    {
      name: "Sarah M.",
      text: "Booked on WhatsApp and got a same-day appointment. The team arrived right on time, explained everything clearly, and the pricing was exactly what they quoted. My place has never looked better!",
      rating: 5
    },
    {
      name: "David K.",
      text: "Super professional and friendly. They handled my car detailing and a few home fixes in one visit, which saved me so much hassle. Honest work, fair prices — I'll definitely be calling them again.",
      rating: 5
    },
    {
      name: "Priya R.",
      text: "I was nervous about hidden fees, but Apex was completely upfront from the start. The Premium Package was worth every penny. Fast response, great communication, and outstanding results.",
      rating: 5
    }
  ],

  // --- Social links (optional) ---
  // Leave any value as "" to hide that icon/link.
  socialLinks: {
    instagram: "https://instagram.com/apexhomeauto",
    facebook: "https://facebook.com/apexhomeauto",
    tiktok: "",
    website: ""
  }
};
