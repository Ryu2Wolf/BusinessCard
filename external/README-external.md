# Place 8th Wall Engine Files Here

The `external/` folder must contain the AR runtime files copied from the official
8th Wall image-targets example repo.

---

## ✅ The Easiest Method — Download ZIP & Copy

**Step 1 — Download the image-targets example**

Go to:
```
https://github.com/8thwall/aframe-image-targets-example
```
Click **Code → Download ZIP**, then unzip it.

**Step 2 — Copy the entire `external/` folder**

Inside the unzipped folder you will find an `external/` folder.
Copy that **entire folder** into your project root, replacing this one.

Your `external/` should end up looking like this:

```
external/
  scripts/
    8frame-1.5.0.min.js     ← patched A-Frame (this is what loads A-Frame)
  xr/
    xr.js                   ← the 8th Wall AR engine
    (+ other .wasm/.js chunks)
  xrextras/
    xrextras.js             ← helper components for image targets
    (+ other supporting files)
  xrextras-shared-resources/
  landing-page/
```

---

## What Each File Does

| File / Folder | Purpose |
|---|---|
| `xr/xr.js` | The 8th Wall AR engine — handles camera + image tracking |
| `scripts/8frame-1.5.0.min.js` | A patched version of A-Frame compatible with 8th Wall |
| `xrextras/xrextras.js` | Components like `xrextras-named-image-target` used in `index.html` |

These paths are already wired up correctly in `index.html` — you just need the files to be there.

---

## Why Aren't These Files in the Repo?

These binary files are large and distributed under separate licenses.
The 8th Wall example repo is the canonical source — always copy from there
so you get the latest compatible version.
