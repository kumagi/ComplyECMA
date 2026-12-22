/*---
description: jillclimb typed_arguments::missing_positions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(0);
var i = {
  valueOf: function() {
    throw 7;
  },
};
var n;
try {
  a.at(i);
} catch (e) {
  n = e;
}
checkEval(n === 7 && !a.includes(1, i) && a.lastIndexOf(undefined, i) === -1
  && a.indexOf(1, i) === -1, "true");


;__ce.end(undefined);
