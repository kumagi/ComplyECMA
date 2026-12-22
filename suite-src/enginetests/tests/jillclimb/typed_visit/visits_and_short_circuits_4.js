/*---
description: jillclimb typed_visit::visits_and_short_circuits_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1]);
var value = {};
var result;
try {
  a.forEach(function() {
    throw value;
  });
} catch (e) {
  result = e;
}
checkEval(result === value, "true");


;__ce.end(undefined);
