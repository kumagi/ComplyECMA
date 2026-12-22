/*---
description: jillclimb lower_binding::lexical_functions_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer([\u0066]) { {function f(){}} return f } checkEval(outer([7])===7, "true");

;__ce.end(undefined);
