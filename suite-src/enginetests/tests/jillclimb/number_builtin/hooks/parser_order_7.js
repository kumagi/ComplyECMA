/*---
description: jillclimb number_builtin::hooks::parser_order_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var a = {};
a[Symbol.toPrimitive] = function(hint) {
  log += hint;
  return 12n;
};
var b = {};
b[Symbol.toPrimitive] = function(hint) {
  log += hint;
  return 16;
};
checkEval(parseInt(a, b) === 18 && log === "stringnumber", "true");


;__ce.end(undefined);
