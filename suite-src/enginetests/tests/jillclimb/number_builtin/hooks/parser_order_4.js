/*---
description: jillclimb number_builtin::hooks::parser_order_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = 0;
var a = {
  toString: function() {
    log = 1;
    return 122n;
  },
};
var b = {
  valueOf: function() {
    log = log * 10 + 2;
    return 3;
  },
};
checkEval(parseInt(a, b) === 17 && log === 12, "true");


;__ce.end(undefined);
