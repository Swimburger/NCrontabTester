import { access, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const assetsDirectory = ".cloudflare/output/v1/workers/default/assets";
const indexPath = join(assetsDirectory, "index.html");
const index = await readFile(indexPath, "utf8");

if (index.includes("{fingerprint}")) {
  throw new Error(
    `Cloudflare packaged the unprocessed Blazor HTML template from wwwroot instead of the published output in dist/wwwroot: ${indexPath}`,
  );
}

const bootstrapMatch = index.match(/<script\s+src="([^"]*blazor\.webassembly(?:\.[^"]+)?\.js)"/);
if (!bootstrapMatch) {
  throw new Error(`The published Blazor bootstrap script is missing from ${indexPath}`);
}

await access(join(dirname(indexPath), bootstrapMatch[1]));
