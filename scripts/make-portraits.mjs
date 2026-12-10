// Plain crops and resizes of the approved photograph. No retouching or upscaling.
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SOURCE = fileURLToPath(new URL("./source-portrait.jpg", import.meta.url));
const OUT = fileURLToPath(new URL("../public/images/", import.meta.url));

// Source is the approved photograph already trimmed to 380x925 to remove another person.
const crops = {
  "sridhar-about": { left: 116, top: 0, width: 264, height: 330 },
  "sridhar-editorial": { left: 20, top: 0, width: 360, height: 450 },
  "sridhar-square": { left: 150, top: 0, width: 200, height: 200 },
  "sridhar-avatar": { left: 175, top: 0, width: 150, height: 150, resize: 96 },
};

for (const [name, { resize, ...region }] of Object.entries(crops)) {
  let image = sharp(SOURCE).extract(region);
  if (resize) image = image.resize(resize);
  await image.jpeg({ quality: 90, mozjpeg: true }).toFile(`${OUT}${name}.jpg`);
}
