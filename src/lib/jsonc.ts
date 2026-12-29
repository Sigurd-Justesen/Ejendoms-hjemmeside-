/** Læser JSON-filer med kommentarer. Linjer må starte med to skråstreger, og blokkommentarer er tilladt. */
export function parseJsonc(input: string): unknown {
  let out = "";
  let i = 0;
  let inString = false;

  while (i < input.length) {
    const c = input[i];
    const next = input[i + 1];

    if (inString) {
      out += c;
      if (c === "\\") {
        out += next ?? "";
        i += 2;
        continue;
      }
      if (c === '"') inString = false;
      i += 1;
      continue;
    }

    if (c === '"') {
      inString = true;
      out += c;
      i += 1;
      continue;
    }

    if (c === "/" && next === "/") {
      i += 2;
      while (i < input.length && input[i] !== "\n") i += 1;
      continue;
    }

    if (c === "/" && next === "*") {
      i += 2;
      while (i < input.length && !(input[i] === "*" && input[i + 1] === "/")) i += 1;
      i += 2;
      continue;
    }

    out += c;
    i += 1;
  }

  return JSON.parse(out);
}
