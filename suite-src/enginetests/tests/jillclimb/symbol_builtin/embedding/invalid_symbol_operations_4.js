/*---
description: jillclimb symbol_builtin::embedding::invalid_symbol_operations_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Symbol.prototype.toString();

});

;__ce.end(undefined);
