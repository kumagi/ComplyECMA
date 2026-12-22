/*---
description: jillclimb dynamic::sources::fresh
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(\"42\");\n} catch {\n  -1;\n}\n"), "42");

;__ce.end(undefined);
