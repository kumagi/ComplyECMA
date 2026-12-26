/*---
description: js_interpreter global_functions::evaluates_simple_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("2 + 3")
;
checkEval(eval("true"), "true");
checkEval(eval("\"hello\""), "hello");

;__ce.end(undefined);
