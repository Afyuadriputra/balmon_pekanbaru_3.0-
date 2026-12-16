# M4-R2 — Adaptive Feedback Button & Survey Introduction Experience
**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (`balmon_pekanbaru_2.0` / Balmon Pekanbaru 3.0)  
**Target Survey:** `https://forms.gle/W1W1y2ZeedUiJ5gN9`  
**Date:** 2026-12-16  
**Final Status:** `M4_R2_COMPLETE_VERIFIED`

---

## 1. Executive Summary
Menindaklanjuti implementasi M4, telah dilakukan penyempurnaan pengalaman umpan balik melalui:
1. **Adaptive Feedback Button (`WebsiteFeedbackCTA.svelte`):** Pada mobile (`< 768 px`), tombol mengambang menjadi **compact icon button (`48 × 48 px`, `rounded-full`)** yang menurunkan cakupan area layar pada viewport `320×568` dari **3.76%** menjadi **1.27%** (pengurangan ~66%), dan pada `390×844` dari **2.07%** menjadi **0.70%**, tanpa mengorbankan target sentuh ergonomis (`>= 44×44 px`) maupun accessible name (`"Beri masukan — Survei evaluasi website"`). Pada tablet/desktop (`>= 768 px`), tombol tetap menampilkan ikon + label `"Beri Masukan"` (`134 × 44 px`).
2. **Survey Introduction Dialog (`WebsiteFeedbackDialog.svelte`):** Satu instance dialog berbasis `bits-ui` `Dialog` di `+layout.svelte` yang dipicu secara seragam oleh tombol mengambang maupun tautan `"Survei Evaluasi Website"` di footer. Pada mobile (`< 640 px`) tampil sebagai **responsive bottom sheet** (`rounded-t-2xl`, `max-h-[88dvh]`, safe-area aware), sedangkan pada tablet/desktop (`>= 640 px`) tampil sebagai **centered modal** (`max-w-[440px]`). Google Forms hanya dibuka melalui native anchor `"Mulai Survei"` (`target="_blank" rel="noopener noreferrer"`).

---

## 2. MCP & Skill Utilization
- **CodeGraph (`codegraph_explore`):** Pemetaan relasi `WebsiteFeedbackCTA`, `feedback`, `Footer`, `+layout.svelte`, `AccessibilityPanel`, dan `MobileNav`.
- **Trail (`trail_find_code`):** Verifikasi riwayat simbol dan struktur komponen shell.
- **Skills yang diterapkan:** `20_principles_of_UX_&_animation`, `impeccable`, `ui-taste`, `web-design-guidelines`, `antislop-ui`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-code`, `ponytail`, `tdd`, `ponytail-review`, `security-audit`.

---

## 3. Existing UI/UX Findings & Design Decisions

### Baseline Visual Audit (`r2-before`)
- Tombol mengambang M4 sebelumnya (`155.1 × 44 px`) menutupi **3.76%** viewport `320×568` dan **2.07%** viewport `390×844`.
- Pemicu sebelumnya langsung membuka tab eksternal Google Forms tanpa pengantar durasi/jumlah pertanyaan/privasi.

### Adaptive Button Design Decision
- `<button type="button">` semantik dengan `aria-haspopup="dialog"` dan `aria-expanded={dialogOpen}`.
- Mobile (`< md:`): `size-12 rounded-full` (`48 × 48 px`), ikon `MessageSquareText`, label visual disembunyikan (`hidden md:inline`).
- Tablet & Desktop (`md:+`): `md:h-11 md:w-auto md:rounded-xl md:px-3.5 md:py-2.5` dengan ikon + `"Beri Masukan"`.
- Mempertahankan seluruh aturan visibilitas M4 (tersembunyi pada `#hero`, saat `<footer>` terlihat, saat `AccessibilityPanel` terbuka, dan pada error page).

### Dialog Design Decision
- Menggunakan `Dialog` dari `bits-ui` (konsisten dengan `AccessibilityPanel.svelte` dan `MobileNav.svelte`), tanpa dependency baru dan tanpa GSAP.
- Mobile (`< sm:`): Bottom sheet di bagian bawah viewport (`rounded-t-2xl`, `pb-[max(1.25rem,env(safe-area-inset-bottom))]`, `max-h-[88dvh] overflow-y-auto`), mendukung tombol `Tutup dialog`, `Nanti Saja`, dan `Escape` tanpa mewajibkan drag gesture.
- Desktop (`sm:+`): Centered modal (`max-w-[440px]`, `rounded-2xl`, `max-h-[90dvh] overflow-y-auto`).

---

## 4. Evaluation of 25 UX Principles (M4-R2 Scope)
- **Applicable & Applied:** Jakob's Law (bottom sheet mobile & centered modal desktop), Fitts's Law (`48×48 px` compact mobile target + full-width bottom sheet CTA di zona ibu jari), Hick's Law (2 aksi jelas: `Mulai Survei` / `Nanti Saja`), Miller's Law (3 poin ringkas dalam kartu info), Aesthetic-Usability Effect (token `#102F46`, `#006FB4`, `#DCE7EE`), Law of Proximity & Common Region (pengelompokan kartu info survei), Law of Similarity & Uniform Connectedness (konsistensi dengan `AccessibilityPanel`), Law of Prägnanz & Occam's Razor (single dialog instance, compact icon mobile), Von Restorff Effect (navy `#102F46`, tidak menyaingi `#9B0010` Pengaduan), Peak-End Rule & Goal-Gradient & Parkinson's Law (ekspektasi 4–6 menit, 22 pertanyaan, tanpa identitas wajib sebelum membuka Google Forms), Tesler's Law & Postel's Law (kompleksitas form tetap di Google Forms, tautan eksternal aman), Doherty Threshold (transisi CSS 160–200 ms, `motion-reduce`), Pareto Principle, Cognitive Load, Chunking, Mental Model, Selective Attention (mengurangi gangguan visual mobile hingga 66%–72%).
- **Not Applicable:** Zeigarnik Effect (tidak menyimpan progres survei parsial di klien).

---

## 5. Architecture & Files Changed

| File | Action | Purpose |
|---|---|---|
| `src/lib/config/feedback.ts` | Modified | Menambahkan metadata dialog pengantar survei terpusat |
| `src/lib/components/atoms/WebsiteFeedbackCTA.svelte` | Modified | Tombol adaptif (`48×48 px` mobile, label desktop) memicu dialog |
| `src/lib/components/organisms/shell/WebsiteFeedbackDialog.svelte` | Created | Dialog pengantar responsif (bottom sheet mobile / centered modal desktop) |
| `src/lib/components/organisms/shell/Footer.svelte` | Modified | Mengubah tautan survei menjadi `<button>` pemicu dialog yang sama |
| `src/routes/+layout.svelte` | Modified | Menyimpan `feedbackDialogOpen` dan merender satu instance `WebsiteFeedbackDialog` |
| `src/lib/config/feedback.test.ts` | Modified | Unit test semantik tombol, single dialog, dan atribut tautan aman |
| `scripts/data/website-feedback.e2e.ts` | Created | Permanent Playwright E2E regression test |

---

## 6. Verification Results (Quality Gates, E2E, Accessibility, Security, Performance)
- **`pnpm run check`:** `0 errors, 0 warnings`.
- **`pnpm exec eslint .`:** Exit code `0`.
- **`node scripts/data/validate.js`:** Gates `T2`, `T13-SCHEMA`, `T4`, `T5`, `T6`, `T10` **PASS**.
- **`pnpm run test:unit -- --run`:** **11/11 files, 119/119 tests PASS**.
- **`pnpm run build`:** Exit code `0` (SSR + client production bundle).
- **`pnpm exec playwright test scripts/data/website-feedback.e2e.ts`:** PASS (desktop & mobile flow, focus restoration, Escape, single dialog, compact size, `overflowX: false`).
- **Multi-Viewport Audit (`r2_verify.mjs`, 11 viewports `320×568`–`1920×1080` + landscape `667×375`):** `overflowX: false`, `dialogOverflowX: false`, `0` console errors, `0` page errors.
- **Evidence Screenshots:** `reports/website-feedback/M4/evidence/r2-before/` dan `reports/website-feedback/M4/evidence/r2-after/`.
- **Pre-existing non-blocking finding:** `catatan/FRONTEND_FINAL_OPTIMIZATION_AND_QA_MASTER.md` (Prettier warning di luar cakupan).

---

## 7. Final Status
**`M4_R2_COMPLETE_VERIFIED`**
