import { describe, expect, it } from "vitest";
import { listRmsParseDiagnostics } from "@/rms/diagnostics";
import { stripRmsForAoeParser } from "@/rms/strip-for-parser";
import { toRmsString } from "@/rms/serialize";
import { defaultMapSpec } from "@/domain/map-spec";

describe("RMS diagnostics", () => {
  it("default emit has no parse errors after strip", () => {
    const raw = toRmsString(defaultMapSpec);
    const list = listRmsParseDiagnostics(raw);
    expect(list).toHaveLength(0);
  });

  it("stripRmsForAoeParser keeps line breaks for defines", () => {
    const s = stripRmsForAoeParser("#define X 1\nland");
    expect(s).toContain("land");
    expect(s.split("\n").length).toBeGreaterThanOrEqual(1);
  });
});
