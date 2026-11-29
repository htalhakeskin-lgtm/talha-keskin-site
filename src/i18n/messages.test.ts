import { describe, expect, it } from "vitest";

import en from "../../messages/en.json";
import tr from "../../messages/tr.json";

/** All leaf keys as "Namespace.key" paths. */
function keys(node: unknown, prefix = ""): string[] {
  if (typeof node !== "object" || node === null) return [prefix];
  return Object.entries(node).flatMap(([key, value]) =>
    keys(value, prefix ? `${prefix}.${key}` : key),
  );
}

/** ICU placeholders and rich-text tags used by a message: "{name}", "<accent>". */
function tokens(message: string): string[] {
  return [...message.matchAll(/\{(\w+)|<(\w+)>/g)].map((m) => m[1] ?? m[2] ?? "").sort();
}

function leaf(root: unknown, path: string): string {
  return String(
    path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], root),
  );
}

describe("messages", () => {
  it("BR-I18N-002: tr and en have exactly the same keys", () => {
    expect(keys(en).sort()).toEqual(keys(tr).sort());
  });

  it("BR-I18N-002: no message is empty", () => {
    for (const [name, catalogue] of [
      ["tr", tr],
      ["en", en],
    ] as const) {
      for (const path of keys(catalogue)) {
        expect(leaf(catalogue, path).trim(), `${name}:${path}`).not.toBe("");
      }
    }
  });

  it("BR-I18N-002: both languages use the same placeholders and tags", () => {
    for (const path of keys(tr)) {
      expect(tokens(leaf(en, path)), path).toEqual(tokens(leaf(tr, path)));
    }
  });
});
