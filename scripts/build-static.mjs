import { copyFile, cp, mkdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
const pages = ["index.html", "workspaces.html", "portal.html", "google21b6ce432f10d15d.html"];

await mkdir(output, { recursive: true });
await Promise.all([
  ...pages.map((page) => copyFile(new URL(page, root), new URL(page, output))),
  cp(new URL("assets/", root), new URL("assets/", output), { recursive: true }),
]);
