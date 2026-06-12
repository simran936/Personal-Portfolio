# Simran Sahani — Portfolio Website

A premium, production-ready portfolio built with **React + Vite + Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

---

## 📧 Setting Up Email (Contact Form)

The contact form uses **EmailJS** — free for up to 200 emails/month.

### Steps:
1. Go to [emailjs.com](https://www.emailjs.com/) and create a free account.
2. Add an **Email Service** (Gmail, Outlook, etc.) → copy the **Service ID**.
3. Create an **Email Template** with these variables:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email
   - `{{subject}}` — subject line
   - `{{message}}` — the message body
   - `{{to_email}}` — your email (set as `simransahani936@gmail.com` in template)
4. Copy your **Template ID** and **Public Key**.
5. Open `src/components/sections/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   ```

---

## 📄 Resume Download

Place your resume PDF at:
```
public/Simran_Sahani_Resume.pdf
```
The "Download Resume" button will automatically serve it. The filename can be changed in `Contact.jsx`.

---

## 🔗 Update Social Links

In `src/data/resume.js`, update:
```js
linkedin: "https://linkedin.com/in/YOUR_USERNAME",
github: "https://github.com/YOUR_USERNAME",
```

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | UI framework |
| `framer-motion` | All animations |
| `react-type-animation` | Typewriter hero text |
| `react-intersection-observer` | Scroll-triggered reveals |
| `@emailjs/browser` | Contact form email sending |
| `react-hot-toast` | Success/error notifications |
| `lucide-react` | Icon library |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── CustomCursor.jsx     # Animated cursor + trail
│   │   ├── AnimatedText.jsx     # FadeUp, SlideIn, AnimatedWords
│   │   ├── GlassCard.jsx        # 3D tilt glass cards
│   │   └── MagneticButton.jsx   # Magnetic hover buttons
│   ├── sections/
│   │   ├── LoadingScreen.jsx    # Cinematic loading screen
│   │   ├── Hero.jsx             # Landing with typewriter + parallax
│   │   ├── About.jsx            # About + highlights grid
│   │   ├── Experience.jsx       # Timeline with cards
│   │   ├── Projects.jsx         # 2-col project showcase
│   │   ├── Skills.jsx           # Tags + proficiency bars
│   │   ├── Education.jsx        # Education + certifications
│   │   └── Contact.jsx          # Form + resume download
│   └── layout/
│       ├── Navbar.jsx           # Sticky nav + mobile menu
│       └── Footer.jsx           # Footer
├── data/
│   └── resume.js                # All portfolio content — edit here
├── styles/
│   └── global.css               # Design tokens + utilities
├── App.jsx                      # Root component
└── main.jsx                     # Entry point
```

---

## 🎨 Customization

All portfolio content lives in `src/data/resume.js`. Update:
- Personal info, links
- Work experience
- Projects (add GitHub/live links)
- Skills
- Education

---

## 🌐 Deployment

```bash
npm run build
# Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages
```

For **Vercel**: connect your GitHub repo and it deploys automatically on every push.
