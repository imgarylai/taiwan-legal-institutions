/**
 * @packageDocumentation
 * 臺灣的法院、檢察署、仲裁機構、鄉鎮市區調解委員會、監獄與看守所。
 */

export { correctionalFacilities } from "./data/correctionalFacilities";
export { institutions } from "./institutions";
export {
  findInstitution,
  findInstitutions,
  foldTai,
  institutionKey,
} from "./lookup";
export type { CorrectionalFacility, Institution } from "./types";
