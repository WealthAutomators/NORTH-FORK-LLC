/**
 * Downloads curated Unsplash images for NORTH FORK.
 * Hero, banners, categories, products (×2), and review photos.
 * Uses public Unsplash image URLs — no API key required.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const PRODUCT_IMAGES = {
  "stoneware-dinner-plates": ["photo-1414235077428-338989a2e8c0"],
  "oak-cutting-board": ["photo-1466637574441-749b8f19452f"],
  "waffle-bath-towels": ["photo-1507652313519-d4e9174996dd"],
  "everyday-mug": ["photo-1514228742587-6b1558fcca3d"],
  "woven-wool-rug": ["photo-1616046229478-9901c5536a45"],
  "glass-table-lamp": ["photo-1522771739844-6a9f6d5f14af"],
  "walnut-wall-clock": ["photo-1533090161767-e6ffed986c88"],
  "enamel-pendant-light": ["photo-1513506003901-1e6a229e2d15"],
  "wool-lounge-chair": ["photo-1586023492125-27b2c045efd7"],
  "tufted-accent-chair": ["photo-1567538096630-e0c55bd6374c"],
  "potting-scoop": ["photo-1416879595882-3373a0480b5b"],
  "haworthia-planter": ["photo-1485955900006-10f4d324d411"],
  "terracotta-cactus": ["photo-1459411552884-841db9b3cc2a"],
  "canvas-market-tote": ["photo-1544816155-12df9643f363"],
  "leather-daypack": ["photo-1622560480605-d83c853bc5c3"],
  "canvas-daypack": ["photo-1553062407-98eeb64c6a62"],
  "leather-bifold": ["photo-1627123424574-724758594e93"],
  "pocket-notebook": ["photo-1516414447565-b14be0adf13e"],
  "cotton-dress-shirt": ["photo-1602810318383-e386cc2a3ccf"],
  "wool-watch-cap": ["photo-1576871337632-b9aef4c17ab9"],
  "field-jacket": ["photo-1544022613-e87ca75a784a"],
  "washed-ball-cap": ["photo-1521369909029-2afed882baee"],
  "cotton-bomber": ["photo-1591047139829-d91aecb6caea"],
  "stoneware-vases": ["photo-1565193566173-7a0ee3dbe261"],
  "stoneware-tea-set": ["photo-1519710164239-da123dc03ef4"],
  "espresso-cups": ["photo-1509042239860-f550ce710b93"],
};

const SITE_IMAGES = {
  "hero/hero-1.jpg": "photo-1568605114967-8130f3a36994",
  "banners/about.jpg": "photo-1600585154340-be6161a56a0c",
  "banners/featured.jpg": "photo-1600210492486-724fe5c67fb0",
  "banners/seasonal.jpg": "photo-1500382017468-9049fed747ef",
  "banners/editorial-1.jpg": "photo-1467003909585-2f8a72700288",
  "banners/editorial-2.jpg": "photo-1595433707802-6b2626ef1c91",
  "categories/home-living.jpg": "photo-1616046229478-9901c5536a45",
  "categories/outdoors.jpg": "photo-1416879595882-3373a0480b5b",
  "categories/travel.jpg": "photo-1622560480605-d83c853bc5c3",
  "categories/apparel.jpg": "photo-1594938291221-94f18cbb1630",
  "categories/gifts.jpg": "photo-1513885535751-8b9238bd345a",
};

const REVIEW_IMAGES = [
  "photo-1600210492493-0946911123ea",
  "photo-1600585154526-990dced4db0d",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1600047509807-ba8f99d2cdbc",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600607687644-c7171b42498b",
  "photo-1519710164239-da123dc03ef4",
  "photo-1555041469-a586c61ea9bc",
];

const THEME_FALLBACKS = [
  "photo-1600585154340-be6161a56a0c",
  "photo-1600210492486-724fe5c67fb0",
  "photo-1500382017468-9049fed747ef",
  "photo-1441974231531-c6227db76b6e",
  "photo-1470071459604-3b5ec3a7fe05",
  "photo-1501785888041-af3ef285b470",
  "photo-1518780664697-55e3ad937233",
  "photo-1570129477492-45c003edd2be",
];

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

function parseProducts() {
  const content = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const blocks = content.split(/\n  \{/);
  const products = [];
  for (const block of blocks.slice(1)) {
    const slug = block.match(/slug: "([^"]+)"/)?.[1];
    if (slug) products.push({ slug });
  }
  return products;
}

function buildTargets() {
  const products = parseProducts();
  const targets = [];

  for (const [file, photoId] of Object.entries(SITE_IMAGES)) {
    targets.push({ file, width: file.startsWith("hero") ? 2000 : 1400, photoId });
  }

  for (const product of products) {
    const ids = PRODUCT_IMAGES[product.slug] || [];
    targets.push({ file: `products/${product.slug}-1.jpg`, width: 900, photoId: ids[0] });
    targets.push({ file: `products/${product.slug}-2.jpg`, width: 900, photoId: ids[1] || ids[0] });
  }

  REVIEW_IMAGES.forEach((photoId, i) => {
    targets.push({ file: `reviews/review-${i + 1}.jpg`, width: 600, photoId });
  });

  return targets;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "NorthForkLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

async function main() {
  const targets = buildTargets();
  console.log(`Downloading ${targets.length} Unsplash images...\n`);

  const usedHashes = new Set();
  let success = 0;
  let failed = 0;
  let fallbackIndex = 0;

  for (const target of targets) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    if (fs.existsSync(dest)) {
      console.log(`skip ${target.file} (already present)`);
      continue;
    }

    const tryIds = [target.photoId].filter(Boolean);
    let saved = false;

    for (const photoId of tryIds) {
      try {
        const buf = await download(unsplashUrl(photoId, target.width));
        const hash = crypto.createHash("sha256").update(buf).digest("hex");
        if (usedHashes.has(hash) && photoId !== target.photoId) continue;
        fs.writeFileSync(dest, buf);
        usedHashes.add(hash);
        saved = true;
        success++;
        console.log(`✓ ${target.file} ← ${photoId}`);
        break;
      } catch (err) {
        console.warn(`  retry ${target.file} (${photoId}): ${err.message}`);
        fallbackIndex++;
      }
    }

    if (!saved) {
      failed++;
      console.error(`✗ failed: ${target.file}`);
    }
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
