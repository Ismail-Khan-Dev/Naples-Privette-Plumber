<div align="center">
  <img src="public/images/logo.png" alt="Privette Plumbing Logo" width="300" />
  
  # Privette Plumbing, Inc.

  **Naples' Most Trusted Licensed Plumber — 24/7 Emergency Service**

  [![React](https://img.shields.io/badge/React-18.x-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![GSAP](https://img.shields.io/badge/GSAP-3.x-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
  [![Three.js](https://img.shields.io/badge/Three.js-r160+-black?style=for-the-badge&logo=threedotjs)](https://threejs.org/)

</div>

---

## 📖 Overview

Privette Plumbing is a premium, high-performance landing page application engineered for Naples, FL. Designed with a modern aesthetic, it features advanced scroll-driven animations, an interactive 3D hero experience, and responsive modular architecture. The application is built to maximize user conversion while providing an incredibly smooth, visually engaging journey for users seeking emergency plumbing services.

## ✨ Key Features

- **Interactive 3D Glass Hero**: Utilizing Three.js for a highly polished, interactive refractive cylinder that responds dynamically to user scroll and cursor movement. Time-of-day shaders transition the background based on scroll depth.
- **Scroll Sequence Animation**: Powered by **GSAP (GreenSock)** and **Lenis** for buttery-smooth scrolling. Elements utilize staggered entrance animations, progressive line closures, and parallax properties for a dynamic feel.
- **Dynamic Modular Architecture**: A fully decoupled section-based architecture structured in clean React modules under `src/sections/`.
- **Responsive & Accessible Design**: Engineered using utility-first CSS via **TailwindCSS**. Incorporates intelligent fallbacks for `prefers-reduced-motion`.
- **High-Velocity Performance**: Built on Vite with aggressively optimized dependencies for near-instant module replacement and loading.

---

## 🛠️ Technology Stack

| Ecosystem | Technologies |
| :--- | :--- |
| **Core Framework** | React 18, TypeScript, Vite |
| **Styling & UI** | Tailwind CSS, Lucide React Icons |
| **Animation Engine** | GSAP with ScrollTrigger, Lenis (Smooth Scrolling) |
| **3D Rendering** | Three.js (@react-three/fiber, @react-three/drei) |
| **State / Routing** | React Hooks, Scroll-based Navigation |

---

## 📂 Project Structure

```text
├── public/                 # Static assets (images, icons)
├── src/
│   ├── components/         # Reusable low-level UI components
│   ├── hooks/              # Custom React Hooks
│   ├── lib/                # Utility scripts and classes
│   ├── sections/           # High-level page layout sections (Hero, Services, Footer)
│   ├── App.tsx             # Root Orchestrator and global scroll instances
│   ├── index.css           # Global typography and base Tailwind configurations
│   └── main.tsx            # Application entry point
├── tailwind.config.js      # Utility design system tokens
└── vite.config.ts          # Bundler configuration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.x or later)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ismail-Khan-Dev/Naples-Privette-Plumber.git
   cd Naples-Privette-Plumber
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Spin up the development server:**
   ```bash
   npm run dev
   ```
   *The application will boot on `http://localhost:3000/`.*

### Building for Production

Compile optimized, minified bundles into the `/dist` directory:
```bash
npm run build
npm run preview  # Test the production build locally
```

---

## 🖌️ Design System Highlights

The aesthetic leverages a confident, trustworthy, and modern color palette:
- **Brand Purple (`#5B21A8`)**: Dominant primary accent showcasing luxury and reliability.
- **Naples Gold (`#F59E0B`)**: High-contrast action points indicating emergency and conversion.
- **Dark Navy (`#0F172A`)**: Sleek, modern background contrast.
- **Typography Engine**: Features `Playfair Display` for bold, impactful headlines paired with highly readable `DM Sans` for body copy, delivering a premium "architectural" look.

---

## 🤝 Contribution & License

Engineered with precision for Privette Plumbing, Inc. All rights reserved. Code architectures follow strict ESLint formatting standard requirements set by Vite.
