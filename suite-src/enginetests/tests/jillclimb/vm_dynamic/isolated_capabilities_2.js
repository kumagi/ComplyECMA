/*---
description: jillclimb vm_dynamic::isolated_capabilities_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(...[\"42\"]);\n} catch (e) {\n  -1;\n}\n"), "42");

;__ce.end(undefined);
