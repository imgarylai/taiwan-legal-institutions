/**
 * @packageDocumentation
 * Taiwan legal institutions: courts, prosecutors' offices, arbitration institutions, township
 * mediation committees, prisons and detention centres.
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
