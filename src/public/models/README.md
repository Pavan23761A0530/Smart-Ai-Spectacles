# 3D Models Directory

Place your compressed glTF (.glb) models here.

## Recommended Models

1. **evo-lens.glb** - Main eyewear model for home page
2. **eye.glb** - Detailed eye model for wavefront simulation
3. **lc-lens.glb** - Liquid crystal lens component
4. **components/*.glb** - Individual hardware components

## Model Optimization

### Before uploading:

1. **Reduce polygon count** to <50k triangles
2. **Compress with Draco**:
   ```bash
   npx gltf-pack input.glb -o output.glb
   ```
3. **Bake textures** when possible
4. **Use powers-of-2 texture sizes** (512, 1024, 2048)

### Free Model Resources:

- [Sketchfab](https://sketchfab.com/search?features=downloadable&type=models) (filter: downloadable)
- [Polyhaven](https://polyhaven.com)
- [Poly Pizza](https://poly.pizza)
- [Google Poly Archive](https://poly.pizza)

### Test Your Models:

```bash
# Start dev server
npm run dev

# Check browser console for loading errors
# Monitor Network tab for file sizes
```

### Expected File Sizes:

- Simple model: 100-500 KB
- Medium complexity: 500 KB - 2 MB
- Detailed model: 2-5 MB
- **Avoid**: >5 MB (mobile performance)

## Current Placeholders

The 3D scenes currently use **procedural geometry** (boxes, spheres, cylinders) as placeholders. Replace with your actual models by updating the component imports.
