/*---
description: jillclimb symbol_builtin::embedding::invalid_symbol_operations_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Symbol.for(Symbol.iterator);

});

;__ce.end(undefined);
