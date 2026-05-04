import { describe, expect, it } from "vitest";
import { extractRmsAppendAfterObjectsGeneration } from "@/rms/import-tail";
import { defaultMapSpec } from "@/domain/map-spec";
import { composeRmsOutput, toRmsString } from "@/rms/serialize";

describe("extractRmsAppendAfterObjectsGeneration", () => {
  it("returns empty when OBJECTS_GENERATION reaches EOF", () => {
    const head = `
<OBJECTS_GENERATION>
create_object GOLD {}
`;
    expect(extractRmsAppendAfterObjectsGeneration(head)).toBe("");
  });

  it("captures content after OBJECTS_GENERATION when a later section follows", () => {
    const raw = `
<OBJECTS_GENERATION>
create_object GOLD {}

<LINKING_GENERATION>
#a 1

<CONNECTION_GENERATION>
>b 2
`;
    expect(extractRmsAppendAfterObjectsGeneration(raw)).toBe(`<LINKING_GENERATION>
#a 1

<CONNECTION_GENERATION>
>b 2`);
  });

  it("handles nested-ish braces inside objects block before next section", () => {
    const raw = `
<OBJECTS_GENERATION>
create_object X {
  y 1
}
create_object Z { }

<OTHER>
tail
`;
    expect(extractRmsAppendAfterObjectsGeneration(raw).trim()).toBe("<OTHER>\ntail");
  });
});

describe("composeRmsOutput", () => {
  it("defaults to trimmed head plus single newline when append empty", () => {
    const rms = toRmsString(defaultMapSpec);
    const composed = composeRmsOutput(defaultMapSpec, "");
    expect(composed).toBe(rms.trimEnd() + "\n");
  });

  it("places append after generator body with spacing", () => {
    const tail = `<LINKING_GENERATION>\n#a 5\n`;
    const out = composeRmsOutput(defaultMapSpec, `\n${tail}\n`);
    expect(out.startsWith(toRmsString(defaultMapSpec).trimEnd())).toBe(true);
    expect(out).toContain(`\n\n${tail.trim()}\n`);
  });
});
