/*---
description: jillclimb array_builtin::public::species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let target = {\n  set length(n) {\n    throw n;\n  },\n};\nlet a = [3, 4];\nlet count = 0;\nfunction make(n) {\n  count = n;\n  return target;\n}\na.constructor = { [Symbol.species]: make };\ntry {\n  a.slice(-1);\n  false;\n} catch (e) {\n  e === 1 && count === 1 && target[0] === 4;\n}\n"), "true");

;__ce.end(undefined);
