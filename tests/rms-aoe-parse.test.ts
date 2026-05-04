import { describe, expect, it } from "vitest";
import { parse } from "aoe2-rms-parser";
import { defaultMapSpec, parseMapSpec } from "@/domain/map-spec";
import { stripRmsForAoeParser } from "@/rms/strip-for-parser";
import { toRmsString } from "@/rms/serialize";

describe("aoe2-rms-parser on Studio output", () => {
  it("parses emitted script after stripping #define (unsupported by lexer)", () => {
    const rms = stripRmsForAoeParser(toRmsString(defaultMapSpec));
    const out = parse(rms);
    expect(out.errors ?? []).toHaveLength(0);
    expect(out.ast).toBeDefined();
  });

  it("still parses richer spec", () => {
    const rms = stripRmsForAoeParser(
      toRmsString(
        parseMapSpec({
          ...defaultMapSpec,
          name: "Parse smoke",
          waterMixPercent: 40,
          landPercent: 88,
          playerLandBaseSize: 12,
        }),
      ),
    );
    expect(parse(rms).errors ?? []).toHaveLength(0);
  });
});
