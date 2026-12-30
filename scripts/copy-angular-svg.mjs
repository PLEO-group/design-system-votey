import { copyFileSync, globSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const assets = fileURLToPath(new URL("../assets/", import.meta.url));
const destination = fileURLToPath(new URL("../dist/assets/angular/svg-raw/", import.meta.url));

rmSync(destination, { force: true, recursive: true });

for (const file of globSync(["icons/**/*.svg", "illustrations/**/*.svg"], { cwd: assets })) {
  const output = join(destination, file);
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(join(assets, file), output);
}
