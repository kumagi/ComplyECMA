/*---
description: jillclimb vm_dynamic::guest_grammar_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(\"({secret=1})\");\n} catch (e) {\n  0;\n}\n"), "0");

;__ce.end(undefined);
