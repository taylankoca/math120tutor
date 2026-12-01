import { study9 } from "./c09.js?v=5";
import { study10 } from "./c10.js?v=5";
import { study11 } from "./c11.js?v=5";
import { study12 } from "./c12.js?v=5";
import { study13 } from "./c13.js?v=5";
import { study14 } from "./c14.js?v=5";

export const studies = {
  ...study9,
  ...study10,
  ...study11,
  ...study12,
  ...study13,
  ...study14,
};

export function studyById(id) {
  return studies[id];
}
