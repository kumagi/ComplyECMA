/*---
description: jillclimb number_builtin::hooks::parser_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(parseFloat({
  toString: function() {
    return -9007199254740993n;
  },
}) === -9007199254740992, "true");


;__ce.end(undefined);
