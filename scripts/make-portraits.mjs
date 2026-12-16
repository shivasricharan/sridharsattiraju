// Plain crops and resizes of the approved photograph (914x1280). No retouching.
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SOURCE = fileURLToPath(new URL("./source-portrait.jpg", import.meta.url));
const OUT = fileURLToPath(new URL("../public/images/", import.meta.url));

const crops = {
  "sridhar-about": { region: { left: 57, top: 0, width: 800, height: 1000 }, size: [600, 750] },
  "sridhar-editorial": { region: { left: 0, top: 0, width: 914, height: 1142 }, size: [720, 900] },
  "sridhar-square": { region: { left: 110, top: 50, width: 680, height: 680 }, size: [400, 400] },
  "sridhar-avatar": { region: { left: 110, top: 50, width: 680, height: 680 }, size: [96, 96] },
};

for (const [name, { region, size }] of Object.entries(crops)) {
  await sharp(SOURCE).extract(region).resize(...size).jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}${name}.jpg`);
}
