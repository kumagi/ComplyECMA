/*---
description: jillclimb array_join::public::locales_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = {
  toLocaleString: function() {
    return undefined;
  },
};
checkEval([null, x].toLocaleString() === ",undefined", "true");


;__ce.end(undefined);
