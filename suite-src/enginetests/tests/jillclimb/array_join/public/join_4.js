/*---
description: jillclimb array_join::public::join_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let mark = {};\nlet sep = {\n  toString: function() {\n    throw mark;\n  },\n};\ntry {\n  [].join(sep);\n  false;\n} catch (e) {\n  e === mark;\n}\n"), "true");

;__ce.end(undefined);
