# Pintu Kumar — Portfolio

A modern, dark-themed portfolio site built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js 18+ installed → https://nodejs.org
- npm or yarn

### Steps

```bash
# 1. Extract the zip and open the folder
cd pintu-kumar-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles + Tailwind
│   ├── layout.tsx        # Root layout + metadata/SEO
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Fixed nav with mobile menu
│   ├── Hero.tsx          # Hero section with stats
│   ├── About.tsx         # About + highlights grid
│   ├── Skills.tsx        # Tech stack categories
│   ├── Experience.tsx    # Timeline work history
│   ├── Projects.tsx      # Project cards grid
│   ├── Credentials.tsx   # Education + certifications
│   ├── Contact.tsx       # Contact links
│   ├── Footer.tsx        # Footer
│   └── ScrollReveal.tsx  # Scroll animation logic
├── lib/
│   └── data.ts           # ⭐ ALL your content lives here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## ✏️ How to Update Your Content

**Everything is in one file: `lib/data.ts`**

- Update your GitHub URL → find `github:` in `personalInfo`
- Add a real project → add an object to the `projects` array
- Add a certification → add to `credentials` array
- Change your email/phone → update `contactLinks`

---

## 🌍 Deploy to Vercel (Free — Recommended)

```bash
# 1. Push your code to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main

# 2. Go to https://vercel.com
# 3. Click "Add New Project"
# 4. Import your GitHub repo
# 5. Click Deploy — done in 60 seconds!
```

Your site will be live at: `https://pintu-kumar-portfolio.vercel.app`

---

## 🌍 Deploy to Netlify (Alternative)

```bash
# 1. Build the project
npm run build

# 2. Go to https://netlify.com
# 3. Drag the `.next` folder → Deploy
# OR connect your GitHub repo for auto-deploy
```

---

## 🛠️ Build for Production

```bash
npm run build    # builds optimized production bundle
npm run start    # runs production server locally
```

---

## 📦 Tech Stack

- **Next.js 14** — App Router, SSR/SSG
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Google Fonts** — Syne + DM Sans
- **Vercel** — Recommended hosting (free)

---

## 🎨 Customization Tips

| What to change | Where |
|---|---|
| All text content | `lib/data.ts` |
| Colors / fonts | `tailwind.config.ts` + `app/globals.css` |
| Section layout | Individual component in `components/` |
| SEO metadata | `app/layout.tsx` |
| Add new section | Create component → import in `app/page.tsx` |
