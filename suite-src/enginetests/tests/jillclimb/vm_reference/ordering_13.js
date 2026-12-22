/*---
description: jillclimb vm_reference::ordering_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let a = {};\nlet o = {\n  set p(v) {\n    throw v;\n  },\n};\ntry {\n  o.p = a;\n  false;\n} catch (e) {\n  e === a;\n}\n"), "true");

;__ce.end(undefined);
