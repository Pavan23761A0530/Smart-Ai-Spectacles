# Evo-Lens 3D Interactive Website

> **Instant Vision, Anywhere** — AI-driven adaptive eyewear that measures your eyes and corrects vision in real time, clinic-free.

A production-quality, fully responsive 3D website built with React, Vite, react-three-fiber, Tailwind CSS, and Recharts. Features immersive WebGL scenes, interactive charts, and comprehensive content management.

![Evo-Lens](https://via.placeholder.com/1200x600/0a0a0f/4a90e2?text=Evo-Lens+3D+Website)

## 🌟 Features

### Interactive 3D Scenes

- **Home**: Rotating Evo-Lens eyewear model with auto-rotate
- **Eye Scanning**: Wavefront simulation with Shack-Hartmann spots and IR beam toggle
- **LC Lens**: Interactive liquid crystal lens with voltage control and shader effects
- **Hardware**: Exploded component view with labeled parts

### Comprehensive Pages

- **Home**: Hero section, 3D model, video placeholder, subsystems grid
- **Eye Scanning**: Interactive wavefront analysis, SNR controls, Zernike heatmap
- **Edge AI**: Processing pipeline visualization, latency charts, downloadable data
- **LC Lens**: Tunable lens model, voltage/diopter controls, before/after comparison
- **Hardware**: Exploded view, BOM breakdown, component details, PDF download
- **Dashboard**: Real-time telemetry, interactive charts, CSV export, auto-refresh

### Technical Highlights

- ✅ WebGL-based 3D rendering with react-three-fiber
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design (mobile-first)
- ✅ Dark theme with glass/neumorphism effects
- ✅ Lazy-loaded pages for performance
- ✅ Content management via JSON
- ✅ Accessibility (ARIA labels, semantic HTML, keyboard nav)
- ✅ Chart interactivity with Recharts
- ✅ Video placeholder for 4K demo upload

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Clone or download this project**

   ```bash
   git clone <your-repo-url>
   cd evo-lens-3d-site
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

Build output will be in `/dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
evo-lens-3d-site/
├── public/
│   ├── models/              # Place .glb 3D models here
│   ├── images/              # Images and demo posters
│   └── downloads/           # PDFs and downloadable files
├── src/
│   ├── components/
│   │   ├── 3d/              # React Three Fiber components
│   │   │   ├── Scene.tsx
│   │   │   ├── EvoLensModel.tsx
│   │   │   ├── WavefrontSimulation.tsx
│   │   │   └── LCLensModel.tsx
│   │   ├── layout/          # Navigation, Footer, etc.
│   │   └── ui/              # Shadcn components
│   ├── pages/               # Route pages
│   │   ├── Home.tsx
│   │   ├── EyeScanning.tsx
│   │   ├── EdgeAI.tsx
│   │   ├── LCLens.tsx
│   │   ├── Hardware.tsx

│   │   └── Dashboard.tsx
│   ├── lib/
│   │   ├── content.json     # Editable site content
│   │   └── useContent.ts    # Content management hook
│   ├── styles/
│   │   └── globals.css      # Tailwind + custom styles
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── index.html
├── vite.config.ts
├── package.json
└── README.md
```

## 🎨 Customization

### Update Site Content

Edit `/src/lib/content.json` to change:

- Site title, tagline, descriptions
- Hero section text

- Hardware component details
- Technical specifications
- Contact information

**Example:**

```json
{
  "site": {
    "title": "Evo-Lens",
    "tagline": "Instant Vision, Anywhere",
    "fundingGoal": 1000000,
    "demoVideoUrl": "https://your-video-url.mp4"
  }
}
```

### Add Demo Video

**Option 1: Direct MP4**

1. Place your video in `/public/videos/demo.mp4`
2. Update `content.json`:
   ```json
   "site": {
     "demoVideoUrl": "/videos/demo.mp4"
   }
   ```

**Option 2: YouTube Embed**
Update the Home page modal to use iframe:

```html
<iframe
  width="1280"
  height="720"
  src="https://www.youtube.com/embed/VIDEO_ID?rel=0"
  allowfullscreen
></iframe>
```

### Replace 3D Models

The current 3D models are **placeholder geometries**. To use real models:

1. **Export your model as glTF (.glb)** from Blender, Maya, or Figma
2. **Compress with gltf-pack** (optional):
   ```bash
   npx gltf-pack input.glb -o output.glb
   ```
3. **Place in** `/public/models/`
4. **Update component**, e.g., in `EvoLensModel.tsx`:

   ```tsx
   import { useGLTF } from "@react-three/drei";

   export default function EvoLensModel() {
     const { scene } = useGLTF("/models/evo-lens.glb");
     return <primitive object={scene} />;
   }
   ```

**Free 3D Model Resources:**

- [Sketchfab](https://sketchfab.com) (filter: downloadable, CC0)
- [Polyhaven](https://polyhaven.com/hdris) (HDRI environments)
- [Poly.pizza](https://poly.pizza)

### Styling & Colors

Edit color tokens in `/src/styles/globals.css`:

```css
:root {
  --background: #0a0a0f;
  --primary: oklch(0.7 0.15 240); /* Blue accent */
  --accent: oklch(0.7 0.15 240);
  /* ... */
}
```

### Add New Pages

1. Create new page component in `/src/pages/NewPage.tsx`
2. Add route in `/App.tsx`:
   ```tsx
   import NewPage from "./pages/NewPage";
   // ...
   <Route path="/new-page" element={<NewPage />} />;
   ```
3. Add to navigation in `/src/components/layout/Navigation.tsx`

## 📦 3D Assets & Performance

### Optimization Tips

- **Use Draco compression** for glTF models
- **Lazy load** 3D scenes with `IntersectionObserver` (already implemented)
- **Use LOD** (Level of Detail) for complex models
- **Limit polygon count** to <50k triangles for mobile
- **Test on mobile** devices regularly

### Current 3D Scene Features

- Environment HDRI lighting
- Orbit controls with auto-rotate option
- PBR materials (metallic, roughness)
- Shader materials for LC lens
- Suspense fallback loaders

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Framework: Vite
   - Click "Deploy"

### Deploy to Netlify

1. **Build locally**

   ```bash
   npm run build
   ```

2. **Deploy**
   - Drag `/dist` folder to [Netlify Drop](https://app.netlify.com/drop)
   - Or use Netlify CLI:
     ```bash
     npx netlify-cli deploy --prod
     ```

### Deploy to GitHub Pages

1. **Update `vite.config.ts`**:

   ```ts
   export default defineConfig({
     base: "/repo-name/",
     // ...
   });
   ```

2. **Build and deploy**:
   ```bash
   npm run build
   npx gh-pages -d dist
   ```

## 🔧 Admin Content Editor

The site supports **live content editing** via localStorage:

1. Open browser console
2. Edit content:
   ```js
   const newContent = { ...existingContent, site: { title: "New Title" } };
   localStorage.setItem("evo-lens-content", JSON.stringify(newContent));
   ```
3. Refresh page to see changes

**Note**: This is for quick testing. For production, edit `/src/lib/content.json` directly.

## 📊 Data Export

The Dashboard page allows exporting telemetry data as CSV:

- Processing latency histogram
- Diopter distribution
- Battery usage timeline
- Error vs distance chart

Click the "CSV" button on any chart to download.

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all controls
- Alt text for images (add when using real images)
- Color contrast meets WCAG AA standards

## 📱 Mobile Support

- Responsive breakpoints (sm, md, lg, xl)
- Touch-optimized 3D controls
- Mobile menu with slide-in animation
- Optimized chart sizes for small screens

## 🧪 Testing

_Note: Testing setup is scaffolded but not fully implemented._

To add tests:

1. Install testing libraries:
   ```bash
   npm install -D vitest @testing-library/react @testing-library/jest-dom
   ```
2. Create test files: `*.test.tsx`
3. Run tests:
   ```bash
   npm run test
   ```

## 📄 License

MIT License - feel free to use this for your project.

## 🤝 Contributing

This is a demo/prototype project. Feel free to fork and customize for your needs.

## 📞 Support

For questions or issues:

- Email: contact@evolens.tech
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

## 🎯 Roadmap

- [ ] Replace placeholder 3D models with production assets
- [ ] Upload and embed 4K demo video
- [ ] Add unit tests
- [ ] Implement admin dashboard for content editing
- [ ] Add blog/news section
- [ ] Multi-language support
- [ ] Analytics integration
- [ ] Form validation for contact

---

**Built with ❤️ for democratizing vision care**

Evo-Lens © 2025
