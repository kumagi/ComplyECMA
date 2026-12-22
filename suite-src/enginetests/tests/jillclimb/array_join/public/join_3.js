/*---
description: jillclimb array_join::public::join_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {
  toString: function() {
    return undefined;
  },
};
checkEval([o, null, 19n].join("/") === "undefined//19"
, "true");


;__ce.end(undefined);
