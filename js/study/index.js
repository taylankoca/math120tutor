import { study9 } from "./c09.js";
import { study10 } from "./c10.js";
import { study11 } from "./c11.js";
import { study12 } from "./c12.js";
import { study13 } from "./c13.js";
import { study14 } from "./c14.js";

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
