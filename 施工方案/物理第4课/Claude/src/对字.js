  // 新台词里每个字念到的位置。on('某词')：念到这个词时从 0 变 1；past：念到没有
  const CU = @@CU@@;
  const cuA = (w, k = 0) => { const c = CU[sc]; if (!c) return 0; let i = -1; do i = c.x.indexOf(w, i + 1); while (k-- > 0 && i >= 0); return i < 0 ? 2 : c.f[i]; };
  const on = (w, k = 0, ms = 380) => { const a = cuA(w, k), d = ms / (CU[sc]?.d || 5000); return R(a - .01, a + d); };
  const past = (w, k = 0) => lp >= cuA(w, k) - .01;
  const since = (w, k = 0) => Math.max(0, lp - cuA(w, k)) * (CU[sc]?.d || 5000) / 1000;       // 念到以后过了几秒
