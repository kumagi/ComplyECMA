/*---
description: jillclimb vm_reference::ordering_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let obj = {};\nlet key = {\n  toString: function() {\n    throw obj;\n  },\n};\ntry {\n  obj[key];\n  false;\n} catch (e) {\n  e === obj;\n}\n"), "true");

;__ce.end(undefined);
