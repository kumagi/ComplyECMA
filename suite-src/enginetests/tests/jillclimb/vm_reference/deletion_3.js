/*---
description: jillclimb vm_reference::deletion_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = {};\nlet k = {\n  toString: function() {\n    throw o;\n  },\n};\ntry {\n  delete o[k];\n  false;\n} catch (e) {\n  e === o;\n}\n"), "true");

;__ce.end(undefined);
