/** 法院、檢察署、仲裁機構或鄉鎮市區調解委員會。 */
export type Institution = {
  /** 正式名稱。 */
  readonly name: string;
  /** 常用簡稱。台與臺比對時視為相同，因此只列「臺」的寫法。 */
  readonly aliases: readonly string[];
  readonly kind: "court" | "prosecutors" | "arbitration" | "mediation";
  /** 1 一審、2 二審、3 三審。只有法院與檢察署有。 */
  readonly level?: 1 | 2 | 3;
  /** 調解委員會沒有。 */
  readonly address?: string;
  /** 總機，寫成 (區碼)號碼，號碼與連字號照官方頁面。調解委員會沒有。 */
  readonly phone?: string;
  /** 查證所依據的網頁。 */
  readonly source: string;
  /** 查證日期，YYYY-MM-DD。 */
  readonly checkedOn: string;
  /** 通常的上訴法院，只在由法院及其轄區即可確定唯一答案時填寫。 */
  readonly appealsTo?: string;
};

/** 監獄或看守所。 */
export type CorrectionalFacility = {
  /** 正式名稱。 */
  readonly name: string;
  readonly address: string;
  /** 總機，寫成 (區碼)號碼，號碼與連字號照官方頁面。 */
  readonly phone: string;
  /** 查證所依據的網頁。 */
  readonly source: string;
  /** 查證日期，YYYY-MM-DD。 */
  readonly checkedOn: string;
};
