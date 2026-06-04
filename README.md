
# 💜 She Can Foundation — NGO Website
 
A modern, fully responsive single-page website for **She Can Foundation**, an NGO dedicated to empowering girls and women through education, mentorship, leadership, and career opportunities.
 
---
 
## 🌐 Live Preview
 
Open `index.html` directly in your browser — no build tools or server required.
 
---
 
## 📁 Project Structure
 
```
she-can-foundation/
├── index.html    # Page structure and content (HTML5)
├── style.css     # All styles, animations, and responsive layout
├── script.js     # Interactivity: modal, scroll reveal, count-up, nav
└── README.md     # This file
```
 
---
 
## ✨ Features
 
| Feature | Details |
|---|---|
| **Responsive Design** | Mobile-first layout, collapses gracefully at 900px and 600px |
| **Animated Hero** | Floating blobs, fade-up text, glassmorphism stat cards |
| **SVG Illustration** | Custom inline hero artwork — no external image files needed |
| **Scroll Reveal** | Elements animate in as you scroll using `IntersectionObserver` |
| **Count-Up Stats** | Impact numbers animate from 0 when they enter the viewport |
| **Volunteer Modal** | Accessible modal (Escape key + overlay click to close) |
| **Active Nav Link** | Highlights the current section in the navigation bar |
| **Newsletter Form** | Email validation with a success state on the subscribe button |
| **Progress Bar** | Lavender-to-pink reading progress bar at the top of the page |
| **Smooth Scrolling** | CSS `scroll-behavior: smooth` for in-page anchor navigation |
| **Accessibility** | ARIA labels, `sr-only` class, keyboard navigation support |
 
---
 
## 🎨 Design System
 
### Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--lavender` | `#8B5CF6` | Primary brand colour |
| `--lavender-light` | `#C4B5FD` | Highlights, accents |
| `--lavender-pale` | `#EDE9FE` | Backgrounds, badges |
| `--pink` | `#F9A8D4` | Decorative accents |
| `--pink-deep` | `#EC4899` | CTAs, gradients |
| `--text` | `#1F2937` | Body text |
| `--text-muted` | `#6B7280` | Secondary text |
 
### Typography
- **Display / Headings:** [Fraunces](https://fonts.google.com/specimen/Fraunces) — elegant, editorial serif
- **Body / UI:** [Poppins](https://fonts.google.com/specimen/Poppins) — clean, modern sans-serif
---
 
## 🚀 Deployment
 
### GitHub Pages (recommended)
1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch → `main` → `/ (root)`**
4. Your site will be live at `https://<username>.github.io/<repo-name>/`
### Netlify (drag & drop)
1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
2. Drag the `she-can-foundation` folder onto the deploy area
3. Done — live in seconds
---
 
## 🛠️ Customisation
 
### Updating content
All text content lives in `index.html`. Search for the relevant section comment (e.g. `<!-- ── HERO ──`) to find it quickly.
 
### Changing colours
All colour values are CSS custom properties defined at the top of `style.css` inside `:root { }`. Changing a value there updates it everywhere on the site.
 
### Adding sections
1. Add your HTML in `index.html` following the existing section pattern
2. Add styles in `style.css`
3. If the section needs interactivity, add it to `script.js`
---
 
## 📄 License
 
This project was built for **She Can Foundation**. Feel free to adapt it for your own NGO or non-profit with attribution.
 
---
 
*Made with 💜 for every girl who dares to dream.*
 
