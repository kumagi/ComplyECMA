/*---
description: jillclimb typed_sort::script::numeric_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Float64Array([NaN, 0, 10, -0, 2, NaN, -Infinity]);
a.constructor = null;
var b = a.toSorted();
checkEval(b instanceof Float64Array && a.buffer !== b.buffer && Number.isNaN(a.at(0))
  && b.at(0) === -Infinity && Object.is(b.at(1), -0) && Object.is(b.at(2), 0)
  && b.at(3) === 2 && b.at(4) === 10 && Number.isNaN(b.at(5))
  && Number.isNaN(b.at(6)), "true");


;__ce.end(undefined);
