/*---
description: jillclimb typed_visit::reductions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1, 2, 3]);
var ids = "";
var fold = function(acc, x, i, v) {
  "use strict";
  if (this !== undefined || v !== a) throw 9;
  ids += i;
  return acc * 10 + x;
};
checkEval(a.reduce(fold) === 123 && a.reduceRight(fold, 7) === 7321 && ids === "12210", "true");


;__ce.end(undefined);
