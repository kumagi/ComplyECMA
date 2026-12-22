/*---
description: jillclimb copy_properties::execute::nested_spread_is_bounded
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 520;
const o = {
  get p() {
    if (n) {
      n = n - 1;
      return { ...o }.p + 1;
    }
    return 0;
  },
};
let x = 0;
try {
  x = ({ ...o }).p;
} catch (e) {
  x = -1;
}
checkEval(x, "520");


;__ce.end(undefined);
