/*---
description: jillclimb vm_dynamic::grammar_failure_cost
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(\"({secret=1})\");\n} catch (e) {\n  e instanceof SyntaxError;\n}\n"), "true");

;__ce.end(undefined);
