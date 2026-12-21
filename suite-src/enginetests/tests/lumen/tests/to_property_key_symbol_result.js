/*---
description: lumen tests::to_property_key_symbol_result
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=Symbol('k'); var o={}; o[s]=42; var w={[Symbol.toPrimitive](){return s}}; o[w]
;
var o={}; o[{toString(){return 'x'}}]=9; checkEval(o.x, "9");

;__ce.end(undefined);
