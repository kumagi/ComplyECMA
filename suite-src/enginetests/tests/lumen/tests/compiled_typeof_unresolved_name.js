/*---
description: lumen tests::compiled_typeof_unresolved_name
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){ return typeof __missing_compiled_name; } checkEval(f(), "undefined");

;__ce.end(undefined);
