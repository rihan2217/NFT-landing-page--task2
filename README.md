# 🎨 Landing Page UI — Frontend Engineering Task

A responsive landing page built from a Figma design reference, extended with additional pages using a consistent design system.

---

## 🔗 Links

| Resource | URL |
|----------|-----|
| 🌐 Live Preview | [View Live](nft-landing-page-task2.vercel.app) |
| 🎨 Figma Reference | [Open Figma](https://www.figma.com/design/U5oWZGnEQjv3ckO42dWzbV/Untitled?node-id=0-1&t=AiUq7auJiqgyDxUJ-1) |
| 📁 GitHub Repo | [View Repository](https://github.com/rihan2217/NFT-landing-page--task2) |

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Main landing page — Figma replication |
| About Us | `/about` | About the brand/team |
| Contact | `/contact` | Contact form and details |

> **Note:** Store, Games, were removed as per task instructions.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **React JS** | UI Framework |
| **Vite** | Build tool / Dev server |
| **Tailwind CSS** | Styling & responsiveness |
| **React Router DOM** | Client-side routing (`/about`, `/contact`) |
| **React Icons** | Icon library for all icons used |
| **Google Images (URLs)** | Images sourced via public URLs |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm

### Installation & Running Locally

1. **Clone the repository**

```bash
git clone https://github.com/rihan2217/NFT-landing-page--task2
cd your-repo-name
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the dev server**

```bash
npm run dev
```

4. **Open in browser**

```
http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📱 Responsiveness

Fully responsive across all screen sizes using Tailwind CSS utility classes and breakpoints.

| Breakpoint | Width | Status |
|------------|-------|--------|
| Mobile | < 768px | ✅ |
| Tablet | 768px – 1024px | ✅ |
| Desktop | > 1024px | ✅ |

---

### Desktop
![Desktop](./screenshots/desktop.png)

### Tablet
![Tablet](./screenshots/tablets1.png),(./screenshots/tablets2.png),(./screenshots/tablets3.png)

### Mobile
![Mobile](./screenshots/mobiles1.png),(./screenshots/mobiles2.png),(./screenshots/mobiles3.png),(./screenshots/mobiles4.png)

## 📁 Project Structure

```
├── public/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Landing, About, Contact pages
│   ├── App.jsx          # Root component with React Router setup
│   ├── main.jsx         # Vite entry point
│   └── index.css        # Tailwind directives
├── index.html
├── vite.config.js
└── package.json
```

---

## 📝 Notes

- This is my **first time working with Figma**, so the replication was done by visual instinct rather than using Figma's inspect tools.
- The **overall layout and section structure** closely matches the design.
- **Images** are different from the original design — public image URLs from Google were used as placeholders since the original assets weren't extractable.
- **Fonts** may differ slightly from the Figma design.
- Icons are handled using the **React Icons** library.

---

## ✅ Task Checklist

- [✅] Landing page layout replication
- [✅] Tailwind CSS for styling
- [✅] Fully responsive — Mobile, Tablet, Desktop
- [✅] React Router for multi-page navigation
- [✅] About Us page
- [✅] Contact page
- [✅] Removed Store, Games
- [✅] Live deployment

---

## 👤 Author

**Md Rihan**
- GitHub: [rihan2217](https://github.com/your-username)
- Email: rihan17dev@email.com