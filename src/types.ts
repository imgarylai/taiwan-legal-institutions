/** A court, prosecutors' office, arbitration institution or township mediation committee. */
export type Institution = {
  /** The official name. */
  readonly name: string;
  /** Short names that people type. 台 and 臺 are folded, so only 臺 is listed. */
  readonly aliases: readonly string[];
  readonly kind: "court" | "prosecutors" | "arbitration" | "mediation";
  /** 1 district, 2 high, 3 supreme. Courts and prosecutors' offices only. */
  readonly level?: 1 | 2 | 3;
  /** Mediation committees have none. */
  readonly address?: string;
  /** The main number as (area)number, with the digits and hyphens of the official page. Mediation committees have none. */
  readonly phone?: string;
  /** The page the entry was checked against. */
  readonly source: string;
  /** When it was checked, as YYYY-MM-DD. */
  readonly checkedOn: string;
  /** Where an appeal from here usually goes, only where the court and its area leave one answer. */
  readonly appealsTo?: string;
};

/** A prison or detention centre. */
export type CorrectionalFacility = {
  /** The official name. */
  readonly name: string;
  readonly address: string;
  /** The main number as (area)number, with the digits and hyphens of the official page. */
  readonly phone: string;
  /** The page the entry was checked against. */
  readonly source: string;
  /** When it was checked, as YYYY-MM-DD. */
  readonly checkedOn: string;
};
