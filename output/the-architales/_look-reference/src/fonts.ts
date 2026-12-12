import { continueRender, delayRender, staticFile } from "remotion";

const FONTS = [
  { family: "Nunito", file: "fonts/nunito-900.woff2", weight: "900" },
  { family: "Inter", file: "fonts/inter-600.woff2", weight: "600" },
];

const handle = delayRender("Loading fonts");

Promise.all(
  FONTS.map(async ({ family, file, weight }) => {
    const face = new FontFace(family, `url(${staticFile(file)})`, { weight });
    await face.load();
    document.fonts.add(face);
  })
).then(() => continueRender(handle));
