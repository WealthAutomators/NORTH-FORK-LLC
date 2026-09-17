/**
 * Optional helper for applying locally sourced custom images.
 * NORTH FORK uses the Unsplash workflow (`npm run images:unsplash`) by default.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const CUSTOM = path.join(ROOT, "assets");

if (!fs.existsSync(CUSTOM)) {
  console.log("No local /assets folder found. Skipping custom image apply.");
  console.log("Use `npm run images:unsplash` to download catalog photography.");
  process.exit(0);
}

console.log(`Found ${CUSTOM}. Copy matching files into public/ as needed.`);
