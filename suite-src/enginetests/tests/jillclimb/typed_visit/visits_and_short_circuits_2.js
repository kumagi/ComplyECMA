/*---
description: jillclimb typed_visit::visits_and_short_circuits_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int16Array([1, 2, 3]);
var n = 0;
checkEval(!a.every(function(x) {
  n++;
  return x < 2;
}) && a.some(function(x) {
  n++;
  return x === 1;
}) && n === 3, "true");


;__ce.end(undefined);
