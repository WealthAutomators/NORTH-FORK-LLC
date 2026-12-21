/**
 * Copy visually inspected images onto the NORTH FORK catalog paths.
 * Sources are staged first so we never overwrite a file still needed as input.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import os from "os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public");
const STAGE = fs.mkdtempSync(path.join(os.tmpdir(), "nf-images-"));

function stage(from) {
  const src = path.join(PUBLIC, from);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source image: ${from}`);
  }
  const dest = path.join(STAGE, from.replaceAll("/", "__"));
  fs.copyFileSync(src, dest);
  return dest;
}

function write(staged, to) {
  const dest = path.join(PUBLIC, to);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(staged, dest);
  console.log(`✓ ${to}`);
}

function both(staged, slug) {
  write(staged, `products/${slug}-1.jpg`);
  write(staged, `products/${slug}-2.jpg`);
}

const plates = stage("products/stoneware-dinner-plates-2.jpg");
const board = stage("products/oak-cutting-board-1.jpg");
const towels = stage("products/waffle-bath-towels-2.jpg");
const mug = stage("products/everyday-mug-1.jpg");
const house = stage("products/everyday-mug-2.jpg");
const rug = stage("products/herringbone-throw-1.jpg");
const lounge = stage("products/herringbone-throw-2.jpg");
const lamp = stage("products/merino-travel-blanket-1.jpg");
const livingSoft = stage("products/merino-travel-blanket-2.jpg");
const clock = stage("products/flax-linen-runner-1.jpg");
const tea = stage("products/flax-linen-runner-2.jpg");
const highland = stage("products/ceramic-table-lamp-1.jpg");
const pendant = stage("products/ceramic-table-lamp-2.jpg");
const scoop = stage("products/garden-hand-tools-1.jpg");
const haworthia = stage("products/herb-planter-set-1.jpg");
const cactus = stage("products/herb-planter-set-2.jpg");
const tote = stage("products/canvas-market-tote-1.jpg");
const leatherPack = stage("products/waxed-canvas-weekender-1.jpg");
const canvasPack = stage("products/waxed-canvas-weekender-2.jpg");
const wallet = stage("products/leather-card-case-1.jpg");
const notebook = stage("products/field-journal-1.jpg");
const shirts = stage("products/chambray-field-shirt-2.jpg");
const beanie = stage("products/wool-watch-cap-1.jpg");
const jacket = stage("products/canvas-chore-coat-1.jpg");
const bomber = stage("products/canvas-chore-coat-2.jpg");
const cap = stage("products/twill-ball-cap-1.jpg");
const vases = stage("products/stoneware-bud-vase-2.jpg");
const espresso = stage("products/pour-over-carafe-2.jpg");
const tufted = stage("products/outdoor-seat-cushion-2.jpg");
const forest = stage("products/waffle-bath-towels-1.jpg");
const kitchen = stage("products/linen-napkin-set-2.jpg");
const about = stage("banners/about.jpg");
const seasonal = stage("banners/seasonal.jpg");

both(plates, "stoneware-dinner-plates");
both(board, "oak-cutting-board");
both(towels, "waffle-bath-towels");
both(mug, "everyday-mug");
both(rug, "woven-wool-rug");
both(lamp, "glass-table-lamp");
both(clock, "walnut-wall-clock");
both(pendant, "enamel-pendant-light");
both(lounge, "wool-lounge-chair");
both(tufted, "tufted-accent-chair");
both(scoop, "potting-scoop");
both(haworthia, "haworthia-planter");
both(cactus, "terracotta-cactus");
both(tote, "canvas-market-tote");
both(leatherPack, "leather-daypack");
both(canvasPack, "canvas-daypack");
both(wallet, "leather-bifold");
both(notebook, "pocket-notebook");
both(shirts, "cotton-dress-shirt");
both(beanie, "wool-watch-cap");
both(jacket, "field-jacket");
both(cap, "washed-ball-cap");
both(bomber, "cotton-bomber");
both(vases, "stoneware-vases");
both(tea, "stoneware-tea-set");
both(espresso, "espresso-cups");

write(house, "hero/hero-1.jpg");
write(forest, "banners/editorial-1.jpg");
write(highland, "banners/editorial-2.jpg");
write(kitchen, "banners/featured.jpg");
write(about, "banners/about.jpg");
write(seasonal, "banners/seasonal.jpg");
write(rug, "categories/home-living.jpg");
write(scoop, "categories/outdoors.jpg");
write(leatherPack, "categories/travel.jpg");
write(jacket, "categories/apparel.jpg");
write(vases, "categories/gifts.jpg");

fs.rmSync(STAGE, { recursive: true, force: true });
console.log("\nMapped verified images onto the NORTH FORK catalog.");
