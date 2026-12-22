/*---
description: jillclimb vm_reference::ordering_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0,
  obj = {},
  key = {
    toString() {
      ++calls;
      return 97 * 103;
    },
  };
obj[key] = 1;
obj[9991n] += 2;
let value = obj[key];
checkEval(delete obj[key] && value === 3 && calls === 3 && obj[9991] === undefined, "true");


;__ce.end(undefined);
