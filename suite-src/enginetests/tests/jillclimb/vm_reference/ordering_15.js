/*---
description: jillclimb vm_reference::ordering_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let a = {};\nObject.defineProperty(globalThis, \"tmp\", {\n  get: function() {\n    throw a;\n  },\n});\ntry {\n  typeof tmp;\n  false;\n} catch (e) {\n  e === a;\n}\n"), "true");

;__ce.end(undefined);
