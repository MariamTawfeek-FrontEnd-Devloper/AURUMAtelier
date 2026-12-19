# AURUM Atelier

A multi-page e-commerce front end for a luxury gold jewelry brand. Browse products, save favorites, manage a cart, and go through a validated checkout, all in the browser with no backend.

**Live demo:** https://mariamtawfeek-frontend-devloper.github.io/AURUMAtelier/

## Features

- **Shop** with category filters, live search, and price sorting (low to high / high to low)
- **Product details** page with a dynamic page title
- **Cart drawer** with add, remove, and quantity controls, plus a live item counter
- **Wishlist** page and heart toggle on every product card
- **Checkout** with form validation (name, email, Egyptian phone number, address, city) and an empty-cart guard
- **Contact form** and **newsletter signup** with validation and feedback messages
- **Persistent state:** cart and wishlist are saved in `localStorage`, with protection against corrupted data
- **Responsive** layout for mobile, tablet, and desktop
- **Accessibility:** `alt` text on images, `aria-label` on icon buttons, and labeled form fields

## Tech Stack

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) (via CDN)
- Vanilla JavaScript (ES modules)
- [Font Awesome](https://fontawesome.com/) icons
- Google Fonts: Lora and Montserrat

## Project Structure

```
AURUMAtelier/
├── index.html        # Home
├── shop.html         # Product listing
├── product.html      # Product details
├── wishlist.html     # Saved items
├── checkout.html     # Checkout
├── about.html        # About
├── contact.html      # Contact
├── images/           # Product and page images
└── src/
    ├── component.js  # Loads the shared header, footer, and cart
    ├── script.js     # App logic (cart, wishlist, shop, forms)
    ├── data.js       # Products, testimonials, and menu links
    ├── styles.css    # Custom styles
    └── components/   # header.html, footer.html, cart.html
```

## Run Locally

The header, footer, and cart are loaded with `fetch`, so the site must be served over HTTP. Opening the HTML files directly with `file://` will not work.

**Option 1: VS Code Live Server**

1. Install the **Live Server** extension.
2. Right-click `index.html` and choose **Open with Live Server**.

**Option 2: Any static server**

```bash
npx serve .
```

Then open the address shown in the terminal.

## Deployment

The site is plain static files and is deployed with **GitHub Pages**, straight from the `main` branch (root folder).

Image and script paths are relative, so the site works from a sub-path such as `/AURUMAtelier/`. File names on GitHub Pages are case-sensitive, so `Hero.jpg` and `hero.jpg` are different files.

## Author

**Mariam Tawfeek**, Front-End Developer
GitHub: [@MariamTawfeek-FrontEnd-Devloper](https://github.com/MariamTawfeek-FrontEnd-Devloper)
