import { arbitration } from "./data/arbitration";
import { courts } from "./data/courts";
import { mediation } from "./data/mediation";
import { prosecutors } from "./data/prosecutors";
import type { Institution } from "./types";

// 標記為 pure，讓沒有用到這個清單的打包結果可以把它移除。
export const institutions: readonly Institution[] =
  /* @__PURE__ */ courts.concat(prosecutors, arbitration, mediation);
