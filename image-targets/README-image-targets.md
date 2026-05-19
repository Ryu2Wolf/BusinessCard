# Place Generated Image Target Files Here

This folder holds `.json` image target files generated from your 2D images.

## How to Generate Your Image Target

Run the 8th Wall CLI tool in your project root:

```bash
npx @8thwall/image-target-cli@latest
```

Follow the prompts:
1. Point it to your image (e.g., the back of a Pokémon Card)
2. Use the "flat" default crop options
3. Save the output to this folder
4. Make sure the name you give it (e.g. `pokemon-card`) matches the `name="pokemon-card"` in `index.html`.

## Tips for a Good Target Image
- Use an image with lots of **sharp corners**, **high contrast**, and **asymmetry**.
- The back of a Pokémon Trading Card is excellent!
- Avoid symmetrical objects, smooth curves (like Pokéballs), or images with too much blank white space.
- Image resolution should be at least 480x640.

## Reference
https://github.com/8thwall/8thwall/blob/main/apps/image-target-cli/README.md
