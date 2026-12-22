/*---
description: jillclimb symbol_builtin::embedding::invalid_symbol_operations_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
let detached = Boolean.prototype.valueOf;
detached();

});

;__ce.end(undefined);
