/*---
description: jillclimb lower_literal::fold_number_addition_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  obj = {
    valueOf() {
      ++n;
      return "a";
    },
  };
checkEval(1 + 2 + obj === "3a" && 1 + (2 + obj) === "12a" && n === 2
  && 0.1 + 0.2 === 0.30000000000000004 && 1e308 + 1e308 === Infinity, "true");


;__ce.end(undefined);
