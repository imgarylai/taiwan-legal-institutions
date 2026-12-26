import {
  findInstitution,
  findInstitutions,
  foldTai,
  institutionKey,
  institutions,
} from "./index";

test("台、臺與簡稱都指向正式機關", () => {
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

test("其他文字查不到任何機關", () => {
  for (const text of ["", "合成調解委員會", "臺北"]) {
    expect(findInstitutions(text)).toEqual([]);
    expect(findInstitution(text)).toBeUndefined();
  }
});

test("指向兩個機關的簡稱：兩個都列出，但不指定任何一個", () => {
  expect(findInstitutions("中山區調解會").map((item) => item.name)).toEqual([
    "臺北市中山區調解委員會",
    "基隆市中山區調解委員會",
  ]);
  expect(findInstitution("中山區調解會")).toBeUndefined();
});

test("只有調解委員會會共用簡稱", () => {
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

test("比對忽略空白與全半形", () => {
  expect(institutionKey(" 合成台　Ａ１ ｶﾞ ")).toBe(
    institutionKey("合成臺A1ガ"),
  );
  expect(findInstitution("台 北　地院")?.name).toBe("臺灣臺北地方法院");
  expect(findInstitutions("中山區 調解會")).toHaveLength(2);
});

test("foldTai 只把台改成臺", () => {
  expect(foldTai("台北 台中 Ａ")).toBe("臺北 臺中 Ａ");
});
