/*---
description: lumen tests::function_expression_name_is_non_strict_immutable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f=function g(){g=1;return g};checkEval(f()===f, "true");

;__ce.end(undefined);
