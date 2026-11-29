/**
 * UMA CATERERS — Menu Data
 * ========================
 * HOW TO UPDATE THE MENU:
 *   1. Open this file in any text editor (Notepad, VS Code, etc.)
 *   2. To ADD a dish:  add a new object { name: "Dish Name", desc: "" } to the right array.
 *   3. To REMOVE a dish: delete that object (and its trailing comma).
 *   4. Save the file. Refresh the browser. Done — no other file needs to change.
 *
 * RULES:
 *   - "name" is required. Keep dish names exactly as you wrote them.
 *   - "desc" is optional — leave as "" if you have no description.
 *   - Do NOT add prices here unless you want them shown publicly.
 *   - Sub-groups inside a category: add { group: "Group Title" } as a separator object.
 */

const MENU = {

  southIndian: {
    label: "South Indian",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4"/><path d="M6 16h12"/></svg>`,
    items: [
      // ── Breakfast / Tiffin ────────────────────────────────────────────────
      { group: "Breakfast & Tiffin" },
      { name: "Idli" },
      { name: "Vada" },
      { name: "Plain Dosa" },
      { name: "Masala Dosa" },
      { name: "Set Dosa" },
      { name: "Upma" },
      { name: "Poha" },
      { name: "Pongal" },
      { name: "Medu Vada" },
      // ── Rice & Biryani ────────────────────────────────────────────────────
      { group: "Rice & Biryani" },
      { name: "Plain Rice" },
      { name: "Lemon Rice" },
      { name: "Tamarind Rice (Puliyogare)" },
      { name: "Coconut Rice" },
      { name: "Curd Rice" },
      { name: "Bisi Bele Bath" },
      { name: "Vegetable Biryani" },
      { name: "Chicken Biryani" },
      { name: "Mutton Biryani" },
      // ── Curries & Gravies ─────────────────────────────────────────────────
      { group: "Curries & Gravies" },
      { name: "Sambar" },
      { name: "Rasam" },
      { name: "Dal Tadka" },
      { name: "Palya (Mixed Vegetable Stir-Fry)" },
      { name: "Kootu" },
      { name: "Avial" },
      { name: "Gojju" },
      { name: "Chicken Curry" },
      { name: "Mutton Curry" },
      // ── Chutneys & Sides ─────────────────────────────────────────────────
      { group: "Chutneys & Sides" },
      { name: "Coconut Chutney" },
      { name: "Tomato Chutney" },
      { name: "Groundnut Chutney" },
      { name: "Pickle (Uppinakayi)" },
      { name: "Papad / Happala" },
      // ── Sweets & Desserts ─────────────────────────────────────────────────
      { group: "Sweets & Desserts" },
      { name: "Payasam" },
      { name: "Kesari Bath" },
      { name: "Obbattu (Holige / Puran Poli)" },
      { name: "Mysore Pak" },
      { name: "Chiroti" },
    ]
  },

  northIndian: {
    label: "North Indian",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3c-4 0-7 2.5-7 7 0 3.5 2 6 5 7v2h4v-2c3-1 5-3.5 5-7 0-4.5-3-7-7-7z"/><path d="M9 19h6"/></svg>`,
    items: [
      // ── Breads ────────────────────────────────────────────────────────────
      { group: "Breads" },
      { name: "Tandoori Roti" },
      { name: "Butter Naan" },
      { name: "Garlic Naan" },
      { name: "Puri" },
      { name: "Bhatura" },
      { name: "Paratha" },
      // ── Vegetarian Curries ────────────────────────────────────────────────
      { group: "Vegetarian Curries" },
      { name: "Paneer Butter Masala" },
      { name: "Palak Paneer" },
      { name: "Shahi Paneer" },
      { name: "Matar Paneer" },
      { name: "Dal Makhani" },
      { name: "Chana Masala" },
      { name: "Rajma Masala" },
      { name: "Aloo Gobi" },
      { name: "Mix Vegetable Curry" },
      // ── Non-Veg Curries ───────────────────────────────────────────────────
      { group: "Non-Vegetarian" },
      { name: "Butter Chicken" },
      { name: "Chicken Tikka Masala" },
      { name: "Mutton Rogan Josh" },
      { name: "Mutton Korma" },
      // ── Rice ──────────────────────────────────────────────────────────────
      { group: "Rice" },
      { name: "Veg Biryani" },
      { name: "Chicken Biryani" },
      { name: "Mutton Biryani" },
      { name: "Jeera Rice" },
      // ── Starters ─────────────────────────────────────────────────────────
      { group: "Starters" },
      { name: "Paneer Tikka" },
      { name: "Veg Seekh Kebab" },
      { name: "Chicken Tikka" },
      { name: "Mutton Seekh Kebab" },
    ]
  },

  chinese: {
    label: "Chinese",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/><path d="M5 7l7-4 7 4"/><path d="M5 17l7 4 7-4"/></svg>`,
    items: [
      // ── Soups ─────────────────────────────────────────────────────────────
      { group: "Soups" },
      { name: "Veg Sweet Corn Soup" },
      { name: "Veg Hot & Sour Soup" },
      { name: "Chicken Sweet Corn Soup" },
      { name: "Chicken Hot & Sour Soup" },
      // ── Rice & Noodles ────────────────────────────────────────────────────
      { group: "Rice & Noodles" },
      { name: "Veg Fried Rice" },
      { name: "Chicken Fried Rice" },
      { name: "Egg Fried Rice" },
      { name: "Schezwan Fried Rice" },
      { name: "Veg Noodles" },
      { name: "Chicken Noodles" },
      { name: "Schezwan Noodles" },
      { name: "Hakka Noodles" },
      // ── Starters ─────────────────────────────────────────────────────────
      { group: "Starters" },
      { name: "Gobi Manchurian (Dry)" },
      { name: "Gobi Manchurian (Gravy)" },
      { name: "Veg Manchurian" },
      { name: "Paneer Chilli" },
      { name: "Chicken Manchurian" },
      { name: "Chicken Chilli" },
      // ── Main Course ───────────────────────────────────────────────────────
      { group: "Main Course" },
      { name: "Veg Manchow Gravy" },
      { name: "Chicken in Manchow Sauce" },
      { name: "Schezwan Paneer" },
      { name: "Mushroom in Black Bean Sauce" },
    ]
  },

  punjabi: {
    label: "Punjabi",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 17h18M5 17V9a1 1 0 011-1h12a1 1 0 011 1v8"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>`,
    items: [
      // ── Starters ─────────────────────────────────────────────────────────
      { group: "Starters" },
      { name: "Amritsari Fish Fry" },
      { name: "Lassi (Sweet / Salted)" },
      { name: "Pindi Chole" },
      // ── Breads ────────────────────────────────────────────────────────────
      { group: "Breads" },
      { name: "Makki di Roti" },
      { name: "Tandoori Roti" },
      { name: "Butter Naan" },
      { name: "Kulcha" },
      // ── Main Course ───────────────────────────────────────────────────────
      { group: "Main Course" },
      { name: "Sarson da Saag" },
      { name: "Dal Makhani" },
      { name: "Rajma Chawal" },
      { name: "Chole Bhature" },
      { name: "Kadhi Pakora" },
      { name: "Aloo Paratha with Dahi" },
      { name: "Butter Chicken" },
      { name: "Mutton Rara" },
      { name: "Keema Matar" },
      // ── Rice ──────────────────────────────────────────────────────────────
      { group: "Rice" },
      { name: "Ambarsari Biryani" },
      { name: "Jeera Rice" },
      // ── Sweets ────────────────────────────────────────────────────────────
      { group: "Sweets" },
      { name: "Phirni" },
      { name: "Gajar Halwa" },
      { name: "Gulab Jamun" },
    ]
  }

};
