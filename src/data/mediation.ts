// 調解委員會不是抄自名冊。《鄉鎮市調解條例》規定每一鄉、鎮、市設一調解委員會，第 35 條準用於
// 直轄市與市的區。找不到附地址的全國名冊，所以名稱依這個規則由鄉鎮市區清單推導，沒有地址。

import type { Institution } from "../types";
import { townships } from "./townships";

const law = "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020003";

export const mediation: readonly Institution[] =
  /* @__PURE__ */ townships.flatMap(([county, towns, checkedOn]) =>
    towns.split(" ").map((town): Institution => ({
      name: `${county}${town}調解委員會`,
      // 同名的區會有相同的簡稱，查詢時全部列出。
      aliases: [`${town}調解委員會`, `${town}調解會`],
      kind: "mediation",
      source: law,
      checkedOn,
    })),
  );
