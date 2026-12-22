/*---
description: jillclimb array_edit::abrupt_traps_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0,\n  p = new Proxy([1, ,], {\n    deleteProperty() {\n      throw 9;\n    },\n    set() {\n      n++;\n      return true;\n    },\n  });\ntry {\n  Array.prototype.reverse.call(p);\n  false;\n} catch (e) {\n  n === 0 && e === 9;\n}\n"), "true");

;__ce.end(undefined);
