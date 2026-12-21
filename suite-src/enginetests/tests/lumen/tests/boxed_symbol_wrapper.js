/*---
description: lumen tests::boxed_symbol_wrapper
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Object(Symbol('z'))
;
checkEval(Symbol.prototype.toString.call(Object(Symbol('z'))), "Symbol(z)");
var s=Symbol('q'); checkEval(Symbol.prototype.valueOf.call(Object(s))===s, "true");
checkEval(Object.getOwnPropertyDescriptor(Symbol.prototype,'description').get.call(Object(Symbol('d'))), "d");

;__ce.end(undefined);
