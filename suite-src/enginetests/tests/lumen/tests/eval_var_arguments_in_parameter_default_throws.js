/*---
description: lumen tests::eval_var_arguments_in_parameter_default_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a){ eval('var a'); return 1; } checkEval(f(), "1");

;__ce.end(undefined);
