import { build } from "esbuild";
const out = "custom_components/roommate/frontend";
await build({ entryPoints: { "roommate-card": "src/card.js", "roommate-3d": "src/view.js" }, outdir: out, bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "none", banner: { js: "/* RoomMate, MIT. Bundled libraries: THIRD_PARTY_LICENSES.txt */" } });
await build({ entryPoints: ["dev/demo.js"], outfile: "dev/dist/demo.js", bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "none" });
import fs from "node:fs";
await build({ entryPoints: ["dev/page.js"], outfile: "dev/dist/page.js", bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "none", charset: "ascii" });
fs.writeFileSync("dev/dist/index.html", fs.readFileSync("dev/page.html", "utf8").replace("/*BUNDLE*/", () => fs.readFileSync("dev/dist/page.js", "utf8").replaceAll("</script", "<\\/script")));
