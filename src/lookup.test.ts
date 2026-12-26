import {
  findInstitution,
  findInstitutions,
  foldTai,
  institutionKey,
  institutions,
} from "./index";

test("台, 臺 and short names mean the official institution", () => {
  for (const text of [
    "北院",
    "台北地院",
    "臺北地方法院",
    "臺灣臺北地方法院",
    " 台灣台北地方法院 ",
  ]) {
    expect(findInstitution(text)?.name).toBe("臺灣臺北地方法院");
  }
  expect(findInstitution("北檢")?.name).toBe("臺灣臺北地方檢察署");
});

test("other text names nothing", () => {
  for (const text of ["", "合成調解委員會", "臺北"]) {
    expect(findInstitutions(text)).toEqual([]);
    expect(findInstitution(text)).toBeUndefined();
  }
});

test("a short name of two institutions offers both and names neither", () => {
  expect(findInstitutions("中山區調解會").map((item) => item.name)).toEqual([
    "臺北市中山區調解委員會",
    "基隆市中山區調解委員會",
  ]);
  expect(findInstitution("中山區調解會")).toBeUndefined();
});

test("only mediation committees share short names", () => {
  const shared = institutions
    .flatMap((item) => item.aliases)
    .filter((alias) => findInstitutions(alias).length > 1);
  expect(shared.length).toBeGreaterThan(0);
  for (const alias of shared) {
    expect(
      findInstitutions(alias).every((item) => item.kind === "mediation"),
    ).toBe(true);
  }
});

test("matching ignores spaces and character width", () => {
  expect(institutionKey(" 合成台　Ａ１ ｶﾞ ")).toBe(
    institutionKey("合成臺A1ガ"),
  );
  expect(findInstitution("台 北　地院")?.name).toBe("臺灣臺北地方法院");
  expect(findInstitutions("中山區 調解會")).toHaveLength(2);
});

test("foldTai writes 台 as 臺 and changes nothing else", () => {
  expect(foldTai("台北 台中 Ａ")).toBe("臺北 臺中 Ａ");
});
