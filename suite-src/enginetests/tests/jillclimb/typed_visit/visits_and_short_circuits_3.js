/*---
description: jillclimb typed_visit::visits_and_short_circuits_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(0);
function no() {
  throw 8;
}
checkEval(a.find(no) === undefined && a.findLastIndex(no) === -1 && !a.some(no)
  && a.every(no), "true");


;__ce.end(undefined);
