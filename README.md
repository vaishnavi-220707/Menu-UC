# UMA CATERERS Website

A production-ready static website for **UMA CATERERS**, Hubballi, Karnataka, India.

## Features
- Premium Indian catering branding (maroon + gold design system)
- Full menu with South Indian, North Indian, Chinese & Punjabi categories
- WhatsApp enquiry form (no backend required)
- Responsive: mobile-first, works on all screen sizes
- Accessible: WCAG AA contrast, keyboard navigation, screen-reader friendly
- Mobile bottom action bar (Call / WhatsApp / Menu)
- Floating WhatsApp button (desktop)

## File Structure
```
menu/
├── index.html          — Main website
├── style.css           — All styles (mobile-first)
├── script.js           — All interactivity
├── menu-data.js        — Menu items (edit ONLY this to update the menu)
├── qr-generator.html   — QR code tool (use AFTER deployment)
└── assets/
    └── poster.jpg      — Promotional poster
```

## Updating the Menu
Open `menu-data.js` in any text editor and add/remove dish objects. No other file needs to change.

## Local Preview
Double-click `index.html` or run a local server:
```bash
npx serve .
# or
python -m http.server 8000
```

## Deployment
See the deployment guide in the project documentation.
