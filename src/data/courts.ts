import type { Institution } from "../types";

// Courts and summary courts: official name, address and telephone from the Judicial Yuan page of
// court information, updated 115-08-25; 憲法法庭 from its own site. A page that did not answer directly
// was read from an Internet Archive copy of 2026.
//
// `appealsTo` is where an appeal from here usually goes, only where the court and its area leave
// one answer. An appeal from a summary court stays in its district court, so it names no court.

export const courts: readonly Institution[] = [
];
