// Mediation committees: not from a directory. 鄉鎮市調解條例 requires one committee in each township,
// and article 35 applies it to the districts of cities and special municipalities. No national
// directory with addresses was found, so the names follow that rule from the list of townships, and a
// committee has no address here.

import type { Institution } from "../types";
import { townships } from "./townships";

const law = "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020003";

export const mediation: readonly Institution[] =
  /* @__PURE__ */ townships.flatMap(([county, towns, checkedOn]) =>
    towns.split(" ").map((town): Institution => ({
      name: `${county}${town}調解委員會`,
      // Districts of the same name share these, and each of them is offered.
      aliases: [`${town}調解委員會`, `${town}調解會`],
      kind: "mediation",
      source: law,
      checkedOn,
    })),
  );
