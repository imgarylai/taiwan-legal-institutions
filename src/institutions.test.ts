import { URL } from "node:url";
import {
  correctionalFacilities,
  findInstitution,
  institutions,
  type Institution,
} from "./index";

const count = (kind: Institution["kind"]): number =>
  institutions.filter((item) => item.kind === kind).length;
const names = new Set(institutions.map((item) => item.name));

const isRealDate = (text: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
};

const isOfficialPage = (text: string): boolean => {
  const { protocol, hostname } = new URL(text);
  return (
    (protocol === "https:" || protocol === "http:") &&
    /\.(gov|org)\.tw$/.test(hostname)
  );
};

const entries = [...institutions, ...correctionalFacilities];

describe("每一筆資料", () => {
  test("來源是官方網頁", () => {
    expect(entries.filter((item) => !isOfficialPage(item.source))).toEqual([]);
  });

  test("日期真實存在", () => {
    expect(entries.filter((item) => !isRealDate(item.checkedOn))).toEqual([]);
  });

  test("電話寫成 (區碼)號碼", () => {
    const phones = entries.flatMap((item) =>
      item.phone === undefined ? [] : [item.phone],
    );
    expect(
      phones.filter((phone) => !/^\(0\d{1,3}\)\d[\d-]{3,8}\d$/.test(phone)),
    ).toEqual([]);
  });

  test("沒有空白的地址", () => {
    expect(
      entries.filter(
        (item) => item.address !== undefined && !item.address.trim(),
      ),
    ).toEqual([]);
  });
});

describe("institutions", () => {
  test("各類筆數完整", () => {
    expect({
      court: count("court"),
      prosecutors: count("prosecutors"),
      arbitration: count("arbitration"),
      mediation: count("mediation"),
    }).toEqual({ court: 78, prosecutors: 30, arbitration: 4, mediation: 368 });
    expect(institutions).toHaveLength(480);
    expect(
      institutions.filter((item) => item.name.endsWith("簡易庭")),
    ).toHaveLength(41);
  });

  test("正式名稱不重複", () => {
    expect(names.size).toBe(institutions.length);
  });

  test("只有法院與檢察署有審級", () => {
    for (const item of institutions) {
      if (item.kind === "court" || item.kind === "prosecutors") {
        expect([1, 2, 3]).toContain(item.level);
      } else {
        expect(item).not.toHaveProperty("level");
      }
    }
  });

  test("除調解委員會外都有地址與電話", () => {
    for (const item of institutions) {
      if (item.kind === "mediation") {
        expect(item).not.toHaveProperty("address");
        expect(item).not.toHaveProperty("phone");
      } else {
        expect(item.address).toMatch(/路|街|大道|村|里/);
        expect(item.phone).toBeDefined();
      }
    }
  });

  test("只寫臺，簡稱不會是別人的正式名稱", () => {
    for (const item of institutions) {
      for (const text of [item.name, ...item.aliases])
        expect(text).not.toContain("台");
      expect(item.aliases.filter((alias) => names.has(alias))).toEqual([]);
    }
  });

  test("上訴到高一審級的法院", () => {
    for (const item of institutions.filter(
      (item) => item.appealsTo !== undefined,
    )) {
      const above = institutions.find((other) => other.name === item.appealsTo);
      expect(above).toMatchObject({
        kind: "court",
        level: (item.level ?? 0) + 1,
      });
      expect(findInstitution(item.appealsTo ?? "")).toBe(above);
    }
  });
});

describe("correctionalFacilities", () => {
  test("29 座監獄與 12 個看守所，各列一次", () => {
    const facilityNames = correctionalFacilities.map(
      (facility) => facility.name,
    );
    expect(new Set(facilityNames).size).toBe(41);
    expect(correctionalFacilities).toHaveLength(41);
    expect(facilityNames.filter((name) => name.endsWith("監獄"))).toHaveLength(
      29,
    );
    expect(
      facilityNames.filter((name) => name.endsWith("看守所")),
    ).toHaveLength(12);
  });

  test("與 institutions 分開", () => {
    expect(
      correctionalFacilities.filter((facility) => names.has(facility.name)),
    ).toEqual([]);
  });

  test("地址完整，用臺且沒有空格", () => {
    for (const { address } of correctionalFacilities) {
      expect(address).toMatch(/^(\d{6})?[^\d台\s]{2}[縣市].+號$/u);
    }
  });
});
