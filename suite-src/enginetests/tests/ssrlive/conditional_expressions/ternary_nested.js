/*---
description: ssrlive/javascript conditional_expressions::ternary_nested
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(true ? (false ? 'a' : 'b') : 'c', "b");

;__ce.end(undefined);
