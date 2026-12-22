/*---
description: jillclimb vm_reference::deletion_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let ran = false;\nlet k = {\n  toString: function() {\n    ran = true;\n    return \"x\";\n  },\n};\ntry {\n  delete null[k];\n  false;\n} catch (e) {\n  !ran && e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
