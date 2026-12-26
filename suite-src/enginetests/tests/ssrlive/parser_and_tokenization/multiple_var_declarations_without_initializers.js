/*---
description: ssrlive/javascript parser_and_tokenization::multiple_var_declarations_without_initializers
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a, b; a = 1; b = 2; checkEval(a + b, "3");

;__ce.end(undefined);
