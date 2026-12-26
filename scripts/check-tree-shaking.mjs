// Bundles a tiny importer of the built package and fails if a list it never asked for came with it.
import { build } from "esbuild";
import console from "node:console";
import process from "node:process";

const institution = "臺灣臺北地方法院";
const facility = "法務部矯正署";

const cases = [
  {
    imports: "correctionalFacilities",
    keeps: [facility],
    drops: [institution, "調解委員會"],
  },
  {
    imports: "institutions",
    keeps: [institution, "調解委員會"],
    drops: [facility],
  },
  {
    imports: "findInstitution",
    keeps: [institution, "調解委員會"],
    drops: [facility],
  },
  {
    imports: "foldTai",
    keeps: ["臺"],
    drops: [institution, facility, "調解委員會"],
  },
];

let failed = false;
for (const { imports, keeps, drops } of cases) {
  const result = await build({
    stdin: {
      contents: `import { ${imports} } from "taiwan-legal-institutions"; console.log(${imports});`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    format: "esm",
    charset: "utf8",
    write: false,
  });
  const [output] = result.outputFiles;
  const missing = keeps.filter((text) => !output.text.includes(text));
  const extra = drops.filter((text) => output.text.includes(text));
  console.log(`bundle of ${imports}: ${output.contents.byteLength} bytes`);
  if (missing.length || extra.length) {
    failed = true;
    console.error(
      `  missing: ${missing.join(", ") || "-"}; not shaken out: ${extra.join(", ") || "-"}`,
    );
  }
}
if (failed) process.exit(1);
