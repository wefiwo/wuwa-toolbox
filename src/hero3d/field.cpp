// 聲之海：波動方程 + 環境湧浪。編成 WebAssembly，沒有任何外部相依
// clang++ --target=wasm32 -O3 -msimd128 -nostdlib -fno-exceptions -fno-rtti -Wl,--no-entry -Wl,--export-dynamic
constexpr int NX = 168, NZ = 96, N = NX * NZ;
#define API extern "C" __attribute__((visibility("default")))
static float cur[N], prv[N], nxt[N], out[N], glow[N];

static inline float wrap(float x) {
  const float T = 6.2831853f;
  return x - T * __builtin_floorf(x / T + .5f);
}
// 拋物線近似 sin，誤差約 0.1%，畫波浪足夠
static inline float sn(float x) {
  x = wrap(x);
  float y = 1.27323954f * x - .405284735f * x * __builtin_fabsf(x);
  return .225f * (y * __builtin_fabsf(y) - y) + y;
}
API int nx() { return NX; }
API int nz() { return NZ; }
API float *heights() { return out; }
API float *glows() { return glow; }

// 在 (x, z) 敲一下，r 是半徑（格），a 是力道
API void poke(float x, float z, float r, float a) {
  int x0 = (int)(x - r * 2), x1 = (int)(x + r * 2), z0 = (int)(z - r * 2), z1 = (int)(z + r * 2);
  if (x0 < 1) x0 = 1; if (z0 < 1) z0 = 1; if (x1 > NX - 2) x1 = NX - 2; if (z1 > NZ - 2) z1 = NZ - 2;
  for (int j = z0; j <= z1; j++)
    for (int i = x0; i <= x1; i++) {
      float dx = (i - x) / r, dz = (j - z) / r, d = dx * dx + dz * dz;
      if (d < 4) { float k = 1 - d * .25f; float v = a * k * k * (1 - d * .5f); cur[j * NX + i] += v; prv[j * NX + i] += v; }
    }
}
// 一步：二維波動方程（c² = .24，邊界吸收），再疊上三道方向不同的湧浪
API void step(float t, float swell) {
  for (int j = 1; j < NZ - 1; j++) {
    const float *c = cur + j * NX, *p = prv + j * NX;
    float *n = nxt + j * NX;
    float ez = j < 8 ? j / 8.f : j > NZ - 9 ? (NZ - 1 - j) / 8.f : 1;
#pragma clang loop vectorize(enable)
    for (int i = 1; i < NX - 1; i++) {
      float lap = c[i - 1] + c[i + 1] + c[i - NX] + c[i + NX] - 4 * c[i];
      n[i] = (c[i] + (c[i] - p[i]) * .988f + .24f * lap) * (.94f + .058f * ez);
    }
    n[1] *= .8f; n[2] *= .9f; n[NX - 2] *= .8f; n[NX - 3] *= .9f;
  }
  for (int i = 0; i < N; i++) { prv[i] = cur[i]; cur[i] = nxt[i]; }
  for (int j = 0; j < NZ; j++) {
    float z = j * .118f;
    float a = sn(z * .9f + t * .42f) * .34f, b = z * 1.7f - t * .55f;
    for (int i = 0; i < NX; i++) {
      float x = i * .118f, w = a * sn(x * .52f - t * .23f + a * 2) + .19f * sn(x * 1.25f + b) + .08f * sn(x * 3.1f - z * 2.2f + t * .9f);
      int k = j * NX + i;
      float c = cur[k]; c = c > .9f ? .9f : c < -.9f ? -.9f : c;
      out[k] = w * swell + c;
      float g = cur[k] < 0 ? -cur[k] : cur[k];
      glow[k] = g > 1 ? 1 : g;
    }
  }
}
