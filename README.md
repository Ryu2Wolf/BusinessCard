# 🎴 Pokémon AR Business Card Workshop

> **Point your phone camera at a Pokémon Card — watch Pikachu appear!**
>
> This project is a beginner-friendly, 100% free & open-source AR web experience built with
> **8th Wall** (free) + **A-Frame** (free) + **GitHub Pages** (free hosting).
> No app download required — it runs right in the mobile browser.

---

## 🌐 Live Demo

👉 **[https://ryu2wolf.github.io/BusinessCard](https://ryu2wolf.github.io/BusinessCard)**

---

## 📦 What You'll Build

| Feature | Details |
|---------|---------|
| AR Framework | 8th Wall Engine (free, open-source binary) |
| 3D Engine | A-Frame (web-based, HTML-friendly) |
| Image Target | Pokémon Card → tracked by phone camera |
| 3D Model | Pikachu (free from [poly.pizza](https://poly.pizza/m/9Apgj-wpfgb), CC BY 3.0) |
| Hosting | GitHub Pages (free, auto-deploys on push) |

---

## 📁 Project Structure

```
BusinessCard/
├── index.html              ← The main AR experience (HTML + A-Frame)
├── package.json            ← Project scripts & dependencies
├── .gitignore
│
├── config/
│   └── webpack.config.js   ← Local dev server + build config
│
├── src/
│   └── index.js            ← JS entry point (add custom code here)
│
├── external/               ← 8th Wall engine files (download separately)
│   └── README-external.md  ← Instructions for what to download
│
├── image-targets/          ← Generated image target JSON files go here
│   └── README-image-targets.md
│
├── models/                 ← 3D models folder
│   ├── README-models.md
│   ├── Pikachu.glb         ← Downloaded from poly.pizza
│   ├── Charmander.glb
│   ├── Squirtle.glb
│   └── Bulbasaur.glb
│
└── .github/
    └── workflows/
        └── deploy.yml      ← Auto-deploys to GitHub Pages on push
```

---

## 🛠️ Workshop: Step-by-Step Setup

### Step 1 — Tools You Need

Install these **once** on your computer:

- **[Node.js](https://nodejs.org/en/download)** (LTS version) — runs the local server
- **[Git](https://git-scm.com/downloads)** — saves and uploads your project
- **[VS Code](https://code.visualstudio.com/)** — code editor (free)

To check if Node is installed, open a terminal and type:
```bash
node --version
```
You should see something like `v20.x.x`.

---

### Step 2 — Get This Project

**Option A — Fork on GitHub (recommended)**
1. Go to `https://github.com/Ryu2Wolf/BusinessCard`
2. Click **Fork** (top right) → creates your own copy
3. Clone your fork to your computer:
```bash
git clone https://github.com/YOUR-USERNAME/BusinessCard.git
cd BusinessCard
```

**Option B — Download ZIP**
1. Click **Code → Download ZIP** on the GitHub page
2. Unzip it somewhere on your computer
3. Open VS Code → File → Open Folder → select the unzipped folder

---

### Step 3 — Download the 8th Wall Engine Files

The easiest way is to grab the **entire `external/` folder** from the official image-targets example:

1. Go to **[https://github.com/8thwall/aframe-image-targets-example](https://github.com/8thwall/aframe-image-targets-example)**
2. Click **Code → Download ZIP** → unzip it
3. Inside the unzipped folder, find the `external/` folder
4. **Copy that entire `external/` folder** into your `BusinessCard/` project root (replace the existing one)

Your `external/` folder should now look like:
```
external/
  scripts/
    8frame-1.5.0.min.js   ← patched A-Frame
  xr/
    xr.js                 ← the 8th Wall AR engine
  xrextras/
    xrextras.js           ← image target helper components
  xrextras-shared-resources/
  landing-page/
```

> 💡 The script paths in `index.html` already match this structure — no editing needed.

---

### Step 4 — Download the 3D Models

1. This project comes pre-configured for four Pokémon!
2. You can download the `.glb` files from poly.pizza:
   - [Pikachu](https://poly.pizza/m/9Apgj-wpfgb)
   - [Charmander](https://poly.pizza/m/d6Ar6_NHbgS)
   - [Squirtle](https://poly.pizza/m/b9AHRGUN8jM)
   - [Bulbasaur](https://poly.pizza/m/aQA7Ls8Y79f)
3. Place them directly inside the `models/` folder:
```
models/
  Pikachu.glb
  Charmander.glb
  Squirtle.glb
  Bulbasaur.glb
```

> 🎨 **Credit:** Models by Tipatat Chennavasin — [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

---

### Step 5 — Generate the Pokémon Card Image Target

The **image target** teaches 8th Wall what to look for through the camera.

**Get your image:**
- A clear picture of the back of a Pokémon Trading Card works best!
- Print it or have it on a screen at **credit card size or larger** for best tracking.
- High contrast, sharp corners, and asymmetric designs = best tracking.

**Generate the target file:**
```bash
npx @8thwall/image-target-cli@latest
```

Follow the prompts:
1. Select your Pokémon card image file
2. Use the "flat" (default) option
3. Use the default crop
4. Select the `image-targets/` output folder
5. When asked for a **name**, type exactly: `pokemon-card`
6. The tool creates a `.json` file and several images

> ⚠️ The name `pokemon-card` in the CLI **must match** `name="pokemon-card"` in `index.html`.

---

### Step 6 — Run Locally

Install the project's dev tools:
```bash
npm install
```

Start the local server:
```bash
npm run serve
```

Open **[http://localhost:8080](http://localhost:8080)** in your browser.

---

### Step 7 — Test on Your Phone

AR needs camera access, which requires **HTTPS**. Use [ngrok](https://ngrok.com/) to create a secure tunnel:

1. [Sign up for ngrok](https://ngrok.com/) (free account)
2. Install it following their instructions
3. With your dev server running, open a **second terminal** and run:
```bash
ngrok http 8080
```
4. Copy the `https://...ngrok-free.app` URL
5. Open it on your phone's browser
6. Allow camera access → point at the Pokémon Card!

---

### Step 8 — Push to GitHub & Go Live

**First-time setup:**
```bash
git init
git add .
git commit -m "Initial Pokémon AR business card"
git branch -M main
git remote add origin https://github.com/Ryu2Wolf/BusinessCard.git
git push -u origin main
```

**After any change:**
```bash
git add .
git commit -m "describe your change"
git push
```

**Enable GitHub Pages:**
1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Every push to `main` auto-builds and deploys!
4. Your live URL: `https://ryu2wolf.github.io/BusinessCard`

---

## 🎨 How the Code Works

Open `index.html` — here's what each key part does:

### Loading the 8th Wall Engine
```html
<script async src="./external/xr/xr.js" data-preload-chunks="slam"></script>
```
- `xr.js` — the AR engine
- `data-preload-chunks="slam"` — loads image tracking capability

### Setting Up the AR Scene
```html
<a-scene xrconfig xrweb="disableWorldTracking: true" xrextras-gesture-detector>
```
- `xrconfig` — connects A-Frame to 8th Wall
- `xrweb="disableWorldTracking: true"` — locks tracking to just the image for maximum stability
- `xrextras-gesture-detector` — enables touch gestures like pinching and swiping

### Connecting to the Image Target
```html
<xrextras-named-image-target name="pokemon-card">
```
- Watches for the "pokemon-card" image target generated from the JSON
- Everything inside this element appears **on top of the card**

### Placing and Controlling the Pokémon
```html
<a-entity id="pokemon-wrapper" xrextras-pinch-scale xrextras-two-finger-rotate>
  <a-entity id="pokemon-entity" gltf-model="#pikachu-model" ...></a-entity>
</a-entity>
```
- **pokemon-wrapper**: Handles 2-finger pinch scaling and rotation.
- **pokemon-entity**: Contains the actual 3D model and its continuous spinning animation.
- A custom JavaScript block at the bottom of `index.html` handles **double-tapping** to swap models and **1-finger dragging** to adjust the pitch.

---

## ⚖️ Tweaking Model Sizes

Downloaded models are rarely the exact same native scale. In `index.html`, you'll find a `models` array at the bottom of the script where you can adjust the scale and position of each Pokémon individually so they all look uniform:
```javascript
const models = [
  { src: './models/Pikachu.glb',    scale: '0.15 0.15 0.15', position: '0 0.12 0' },
  // Edit these numbers to make them larger or smaller!
]
```

---

## 📚 Resources

- **8th Wall Docs:** https://8thwall.org/docs/engine/overview
- **8th Wall A-Frame Image Targets Example:** https://github.com/8thwall/aframe-image-targets-example
- **A-Frame Docs:** https://aframe.io/docs/
- **Poly Pizza (free 3D models):** https://poly.pizza
- **GitHub Pages Guide:** https://docs.github.com/en/pages
- **ngrok (mobile testing):** https://ngrok.com/

---

## 🙏 Credits

- **AR Engine:** [8th Wall](https://8thwall.org) (free & open)
- **3D Framework:** [A-Frame](https://aframe.io) by Mozilla (MIT)
- **Pikachu Model:** [Tipatat Chennavasin](https://poly.pizza/u/Tipatat%20Chennavasin) via [poly.pizza](https://poly.pizza/m/9Apgj-wpfgb) — CC BY 3.0
- **Charmander Model:** [Tipatat Chennavasin](https://poly.pizza/u/Tipatat%20Chennavasin) via [poly.pizza](https://poly.pizza/m/d6Ar6_NHbgS) — CC BY 3.0
- **Squirtle Model:** [Tipatat Chennavasin](https://poly.pizza/u/Tipatat%20Chennavasin) via [poly.pizza](https://poly.pizza/m/b9AHRGUN8jM) — CC BY 3.0
- **Bulbasaur Model:** [Tipatat Chennavasin](https://poly.pizza/u/Tipatat%20Chennavasin) via [poly.pizza](https://poly.pizza/m/aQA7Ls8Y79f) — CC BY 3.0
- **Workshop by:** [@Ryu2Wolf](https://github.com/Ryu2Wolf)

---

*Made with ❤️ for the AR community. Free forever. Fork it, remix it, share it!*
