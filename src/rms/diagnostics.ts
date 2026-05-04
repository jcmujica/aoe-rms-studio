import { parse } from "aoe2-rms-parser";
import { stripRmsForAoeParser } from "@/rms/strip-for-parser";

export type RmsDiagnostic = {
  line: number;
  col: number;
  message: string;
};

/** Run `aoe2-rms-parser` on preprocessed text (`#define` / banner stripped). */
export function listRmsParseDiagnostics(rmsText: string): RmsDiagnostic[] {
  const stripped = stripRmsForAoeParser(rmsText);
  const { errors } = parse(stripped);
  if (!errors?.length) return [];
  return errors.map((e) => ({
    line: e.boundaries.start.line,
    col: e.boundaries.start.col,
    message: e.message,
  }));
}
