import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const rod = process.cwd();
const skjulte = [
  ["src/app/api", ".webhotel-skjul/api"],
  ["src/app/henvendelser", ".webhotel-skjul/henvendelser"],
];

function flyt(fra, til) {
  mkdirSync(path.dirname(path.join(rod, til)), { recursive: true });
  renameSync(path.join(rod, fra), path.join(rod, til));
}

function gendan() {
  for (const [fra, til] of skjulte) {
    const skjult = path.join(rod, til);
    const maal = path.join(rod, fra);
    if (existsSync(skjult) && !existsSync(maal)) {
      renameSync(skjult, maal);
    }
  }
  rmSync(path.join(rod, ".webhotel-skjul"), { recursive: true, force: true });
}

function laesMaskiner() {
  const raa = readFileSync(path.join(rod, "indhold/maskiner.jsonc"), "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const data = JSON.parse(raa);
  return data.maskiner
    .filter((maskine) => maskine.visPaaSiden)
    .map((maskine) => ({
      id: maskine.id,
      navn: maskine.navn,
      timer: (maskine.priser ?? []).some((pris) => pris.enhed === "time"),
      minimumTimer: maskine.minimumTimer ?? 0,
    }));
}

try {
  rmSync(path.join(rod, "out"), { recursive: true, force: true });
  for (const [fra, til] of skjulte) flyt(fra, til);

  const layoutSti = path.join(rod, "src/app/layout.tsx");
  const layoutFoer = readFileSync(layoutSti, "utf8");
  writeFileSync(layoutSti, layoutFoer.replace('export const dynamic = "force-dynamic";', 'export const dynamic = "force-static";'));
  writeFileSync(
    path.join(rod, "src/lib/webhotel-flag.ts"),
    "// Midlertidig under eksport. Filen sættes tilbage bagefter.\nexport const ER_WEBHOTEL = true;\n",
  );

  const build = spawnSync("npx", ["next", "build"], {
    cwd: rod,
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "1",
      NEXT_PUBLIC_WEBHOTEL: "1",
    },
  });
  if (build.status !== 0) {
    throw new Error("Statisk eksport fejlede.");
  }
} finally {
  const layoutSti = path.join(rod, "src/app/layout.tsx");
  if (existsSync(layoutSti)) {
    const layoutNu = readFileSync(layoutSti, "utf8");
    writeFileSync(layoutSti, layoutNu.replace('export const dynamic = "force-static";', 'export const dynamic = "force-dynamic";'));
  }
  writeFileSync(
    path.join(rod, "src/lib/webhotel-flag.ts"),
    "// Sættes til true kun under eksporten til webhotellet. Grok Build-udgaven skal blive false.\nexport const ER_WEBHOTEL = false;\n",
  );
  gendan();
}

const ud = path.join(rod, "out");
if (!existsSync(path.join(ud, "index.html"))) {
  throw new Error("Eksporten mangler index.html.");
}

mkdirSync(path.join(ud, "api/data"), { recursive: true });
for (const fil of ["kontakt.php", "leje.php", "faelles.php"]) {
  cpSync(path.join(rod, "webhotel/api", fil), path.join(ud, "api", fil));
}
cpSync(path.join(rod, "webhotel/api/data/.htaccess"), path.join(ud, "api/data/.htaccess"));
writeFileSync(
  path.join(ud, "api/maskiner-data.php"),
  `<?php\nreturn ${phpArray(laesMaskiner())};\n`,
);
cpSync(path.join(rod, "webhotel/.htaccess"), path.join(ud, ".htaccess"));
cpSync(path.join(rod, "webhotel/.htpasswd.example"), path.join(ud, ".htpasswd.example"));
cpSync(path.join(rod, "webhotel/VEJLEDNING.txt"), path.join(ud, "VEJLEDNING.txt"));

if (existsSync(path.join(ud, "henvendelser"))) {
  throw new Error("Admin-siden må ikke være med i eksporten.");
}

console.log("Statisk eksport ligger i out/");

function phpArray(vaerdi) {
  if (Array.isArray(vaerdi)) {
    return `[${vaerdi.map(phpArray).join(", ")}]`;
  }
  if (vaerdi && typeof vaerdi === "object") {
    return `[${Object.entries(vaerdi)
      .map(([noegle, felt]) => `${phpString(noegle)} => ${phpArray(felt)}`)
      .join(", ")}]`;
  }
  if (typeof vaerdi === "string") return phpString(vaerdi);
  if (typeof vaerdi === "boolean") return vaerdi ? "true" : "false";
  if (typeof vaerdi === "number") return String(vaerdi);
  return "null";
}

function phpString(vaerdi) {
  return `'${vaerdi.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
