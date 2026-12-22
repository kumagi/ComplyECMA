/*---
description: jillclimb collator_builtin::embedding::native_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 64;
const cmp = Intl.Collator("en-u-kn").compare;
const a = {
  toString() {
    if (--n > 0 && cmp(a, 10) >= 0) throw "order";
    return "2";
  },
};
checkEval(cmp(a, 10) < 0 && n === 0, "true");


;__ce.end(undefined);
