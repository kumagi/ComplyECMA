/*---
description: jillclimb array_edit::abrupt_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0,\n  p = new Proxy([1, 2], {\n    set() {\n      n++;\n      return false;\n    },\n  });\ntry {\n  Array.prototype.reverse.call(p);\n  false;\n} catch (e) {\n  n === 1 && e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
