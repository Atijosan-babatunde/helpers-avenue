// Pulls the full-resolution photos and the original SVG logo from the current site
// into /public so the new build uses the client's own originals.
//
//   npm run fetch-assets
//
// The images bundled in /public/images are screen-resolution stand-ins captured for the
// preview. Run this once on a machine with normal internet access, then commit the results.
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const ORIGIN = process.env.SOURCE_ORIGIN ?? "https://helpersavenue.itsolsandservices.com";

/** local file name -> path on the current site (largest variant we found) */
const assets = {
  "images/supported-living.jpg": "/_astro/supported-living.Dh4LWeZH_OcogS.jpg",
  "images/tea-close.jpg": "/_astro/tea-close.Kty10mkv_aMwD6.jpg",
  "images/learning-disability-autism.jpg": "/_astro/learning-disability-autism.Cpq5YTsc_YDymT.jpg",
  "images/respite.jpg": "/_astro/respite.RRswbfJM_AlNSv.jpg",
  "images/cleaning.jpg": "/_astro/cleaning.D96uQQ4L_1SbKzo.jpg",
  "images/family.jpg": "/_astro/family.DmvWnJsC_uJq8.jpg",
  "images/first-conversation.jpg": "/_astro/first-conversation.DfIPQdNx_1Q82BM.jpg",
  "images/front-door.jpg": "/_astro/front-door.DQtchbG0_9cOd4.jpg",
  "images/dad-laugh.jpg": "/_astro/dad-laugh.Cg0ex5Wm_sgMMY.jpg",
  "images/swing.jpg": "/_astro/swing.owRC5hab_2beiNu.jpg",
  "images/garden.jpg": "/_astro/garden.BGiXa09R_1NgjQg.jpg",
  "images/embrace.jpg": "/_astro/embrace.CWFarG3J_Z21IQPR.jpg",
  "images/reading-together.jpg": "/_astro/reading-together.BefA8kaP_Z1uAznM.jpg",
  "images/lake.jpg": "/_astro/lake.BZ7uDCTx_2pLaRi.jpg",
  "images/sink.jpg": "/_astro/sink.CsuODvt-_1Xbo9S.jpg",
  "images/illustration-cooking.jpg": "/_astro/illustration-cooking.T8aT1COt_Z1XyNfb.jpg",
  "images/illustration-conversation.jpg": "/_astro/illustration-conversation.Cvl1-qkr_Z116BdX.jpg",
  "images/illustration-painting.jpg": "/_astro/illustration-painting.IsmW98e-_Z1DLR8w.jpg",
  "images/illustration-cleaning.jpg": "/_astro/illustration-cleaning.B_jNmIFy_Z13FFhF.jpg",
  "images/illustration-lounge.jpg": "/_astro/illustration-lounge.EboW_GAT_rWSRF.jpg",
  "images/illustration-bedroom.jpg": "/_astro/illustration-bedroom.CIR-I6OD_1RqKJ9.jpg",
  "brand/logo.svg": "/logo-original.svg",
};

const root = path.resolve(import.meta.dirname, "..", "public");
let ok = 0;
for (const [local, remote] of Object.entries(assets)) {
  const url = ORIGIN + remote;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const dest = path.join(root, local);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    ok++;
    console.log(`✓ ${local}  (${(buf.length / 1024).toFixed(0)} KB)`);
  } catch (err) {
    console.warn(`✗ ${local}  ${url}  ${err.message}`);
  }
}
console.log(`\n${ok}/${Object.keys(assets).length} assets saved to /public.`);
console.log("If brand/logo.svg downloaded, set USE_SVG_LOGO = true in src/content/site.ts.");
