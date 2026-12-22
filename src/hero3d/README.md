# 首頁 3D「聲之海」

- `field.cpp`：海面的二維波動方程，編成 WebAssembly（約 2 KB，無外部相依）
- `hero.js`：Three.js 場景（海面線條、三座塔、互動），輸出成 `site/hero3d.js`

```
npm i three@0.170 esbuild
clang++ --target=wasm32 -O3 -msimd128 -ffast-math -nostdlib -fno-exceptions -fno-rtti -fvisibility=hidden -Wl,--no-entry -Wl,--export-dynamic -Wl,--strip-all -o field.wasm field.cpp
npx esbuild hero.js --bundle --minify --format=iife --loader:.wasm=binary --target=es2020 --outfile=../../site/hero3d.js
```
