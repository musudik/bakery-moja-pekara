# Moja Pekara 🥖

A modern, responsive website for **Moja Pekara** - a traditional bakery located in Munich, Germany.

![Moja Pekara](images/logo.jpg)

## 🎨 Design

The website features a warm, inviting design inspired by traditional Munich bakeries:

- **Primary Red** (#D32F2F) - CTAs, prices, highlights
- **Dark Gray** (#212121) - Navigation, footer, text
- **White/Cream** - Clean backgrounds for readability
- **Typography**: Playfair Display (headings) + Roboto (body text)

## ✨ Features

### Core Features
- 🍞 **Hero Slideshow** - Automatic 6-image carousel showcasing bakery products
- 📋 **Menu & Prices** - Artisan breads and fine pastries with animated price lists
- 📸 **Photo Gallery** - Interactive gallery with hover effects and lightbox viewer
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🌐 **Bilingual** - German (default) and English language toggle

### Interactive Elements
- Sticky navigation with scroll effects
- Mobile hamburger menu with full-screen overlay
- Scroll-triggered animations for menu items
- Gallery lightbox with keyboard navigation
- Cookie consent banner

### Legal Compliance (German)
- **Impressum** - Legal notice as required by German law (TMG)
- **Datenschutz** - GDPR-compliant privacy policy

## 📁 Project Structure

```
Moja Pekara/
├── index.html          # Main website
├── index.css           # Styles and design system
├── script.js           # JavaScript functionality
├── impressum.html      # Legal notice (German)
├── datenschutz.html    # Privacy policy (German)
├── README.md           # This file
└── images/
    ├── logo.jpg        # Bakery logo
    ├── 6-11.jpg        # Hero slideshow images
    └── 12-17.jpg       # Gallery images
```

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in a web browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 🛠️ Customization

### Update Business Information
Edit the following in `index.html`:
- Phone number (search for `+49 89 XXX XXXXX`)
- Email address (search for `info@mojapekara.de`)
- Social media links

### Update Opening Hours
In `index.html`, find the contact section and modify:
```html
<span data-translate="contact.weekdays">Mo – Fr: 6:00 – 19:00</span>
<span data-translate="contact.saturday">Sa: 6:00 – 16:00</span>
```
Also update in `script.js` for the English translations.

### Update Prices
Modify the prices in both:
1. `index.html` - The static price display
2. `script.js` - The `MenuToggle` class for toggle functionality

### Update Legal Information
Edit `impressum.html` and `datenschutz.html` with actual:
- Business owner name
- Registration numbers
- Tax ID

## 🌐 Supported Browsers

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari & Chrome

## 📝 License

© 2024 Moja Pekara. All rights reserved.

---

**Made with ❤️ for traditional bakery craftsmanship in Munich**
