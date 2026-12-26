import { arbitration } from "./data/arbitration";
import { courts } from "./data/courts";
import { mediation } from "./data/mediation";
import { prosecutors } from "./data/prosecutors";
import type { Institution } from "./types";

// Marked pure so that a bundle that never reads the list leaves it out.
export const institutions: readonly Institution[] =
  /* @__PURE__ */ courts.concat(prosecutors, arbitration, mediation);
