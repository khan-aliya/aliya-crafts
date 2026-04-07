# Aliya Crafts | Upcycled Handmade Decor

A beautiful, accessible, and responsive landing page for an upcycled crafts business. This project is built with pure HTML, CSS, and JavaScript, utilizing Tailwind CSS via CDN for styling. It requires **zero build tools** and can be run directly in your browser.

## ✨ Features

- **WCAG AA Accessibility Compliant:** High color contrast, visible keyboard focus rings, and ARIA labels for screen readers.
- **Zero Build Step:** Uses Tailwind CSS via CDN. No Node.js, npm, or Webpack required.
- **Fully Responsive:** Looks great on mobile phones, tablets, and desktop computers.
- **Interactive UI:** Includes a mobile navigation menu and an accessible modal dialog for the "Send Message" feature.
- **Custom Branding:** Configured with custom brand colors and typography (Fredoka and Inter fonts).

## 📁 File Structure

To run this project locally, you only need these three core files:

1. `index.html` - The main structure of the website, including the Tailwind CDN configuration.
2. `style.css` (or `src/index.css`) - Custom CSS variables, animations, and base styles.
3. `script.js` (or `src/main.js`) - Vanilla JavaScript handling the mobile menu and modal interactions.

## 🚀 How to Run Locally

1. **Download or Copy the Files:** Ensure you have the three files mentioned above in a single folder on your computer.
2. **Link the Files:** Make sure your `index.html` correctly links to your CSS and JS files.
   - CSS: `<link rel="stylesheet" href="./style.css" />`
   - JS: `<script src="./script.js"></script>` (at the bottom of the `<body>`)
3. **Open in Browser:**
   - **Option A (Easiest):** Simply double-click the `index.html` file to open it in Chrome, Safari, or Edge.
   - **Option B (Recommended):** Open the folder in **VSCode** and use the **Live Server** extension. Right-click `index.html` and select "Open with Live Server".

## 🎨 Customization

### Changing Colors and Fonts

The brand colors and fonts are defined in two places to ensure compatibility:

1. **Tailwind Config:** Inside the `<script>` tag in the `<head>` of `index.html`.
2. **CSS Variables:** Inside the `:root` block at the top of your CSS file.

If you want to change a brand color, make sure to update it in both locations!

## 🛠️ Built With

- HTML5
- Vanilla JavaScript
- [Tailwind CSS (via CDN)](https://tailwindcss.com/)
- [Google Fonts](https://fonts.google.com/) (Fredoka & Inter)
- [Lucide Icons](https://lucide.dev/) (via SVG)
