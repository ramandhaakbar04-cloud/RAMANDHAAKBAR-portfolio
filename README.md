# Ramandha Akbar — Portfolio

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features smooth animations, dark theme, and optimized for all devices.

## 📋 Features

- ✨ Smooth typewriter effect for role/title
- 📱 Fully responsive mobile-first design
- 🎨 Modern dark theme with custom color palette
- ⚡ Smooth scroll animations and reveal effects
- 🎯 Scroll progress indicator
- 📊 Intersection Observer for performance optimization
- ♿ Semantic HTML and accessibility considerations
- 🚀 Production-ready with deployment configs

## 📁 Project Structure

```
portofolio_RAMANDHAAKBAR-main/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Interactive features and animations
├── images/             # Portfolio images
├── netlify.toml        # Netlify deployment config
├── vercel.json         # Vercel deployment config
├── .nojekyll           # GitHub Pages configuration
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🚀 Deployment

### Option 1: Deploy to GitHub Pages ⭐ RECOMMENDED

1. Push your code to GitHub
2. Go to **Settings** → **Pages**
3. Set source to **Deploy from a branch**
4. Select **main** branch and **/(root)** folder
5. Click **Save**
6. Your site will be live at: `https://username.github.io/repository-name`

**Note:** The `.nojekyll` file is already included to enable proper deployment.

### Option 2: Deploy to Netlify

**Automatic Deployment (Recommended):**
1. Connect your GitHub repository to Netlify
2. Netlify will auto-detect the `netlify.toml` configuration
3. Deploy is automatic on every push

**Manual Deploy:**
1. Drag and drop the project folder to Netlify
2. Your site will be live immediately

### Option 3: Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect the `vercel.json` configuration
3. Deploy is automatic on every push

### Option 4: Other Static Hosts

This is a static site and can be deployed to:
- Cloudflare Pages
- GitHub Actions
- Firebase Hosting
- AWS S3 + CloudFront
- Surge.sh

## 📖 Customization

### Update Your Information

Edit `index.html` to update:
- Your name and title
- Hero description
- Timeline/experience
- Skills and tools
- Projects
- Contact information
- Social media links

### Customize Colors

Edit the CSS variables at the top of `style.css`:
```css
:root {
    --bg: #0B1120;           /* Background color */
    --text: #E7ECF5;         /* Text color */
    --accent: #F2A65A;       /* Accent/button color */
    --accent-2: #5EEAD4;     /* Secondary accent */
}
```

### Update Your Profile Image

Replace `images/profile-photo.jpg` with your own photo.

## 🔧 Features Breakdown

### Typewriter Effect
Edit the roles array in `script.js` to customize the cycling titles.

### Scroll Animations
Elements automatically animate in as you scroll. Add the `reveal` class to enable this effect.

### Responsive Design
- Mobile-first approach
- Flexible breakpoints
- Touch-friendly navigation
- Fluid typography

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels
- Keyboard navigation
- Color contrast compliant
- Respects `prefers-reduced-motion`

## 📧 Contact

- **Email:** ramandhaakbar04@gmail.com
- **WhatsApp:** +62 813-8727-3072
- **Instagram:** @ramandhaakbar
- **GitHub:** @ramandhaakbar04-cloud

## 📄 License

This project is open source and available for personal use.

---

**Built with ❤️ by Ramandha Akbar** © 2026