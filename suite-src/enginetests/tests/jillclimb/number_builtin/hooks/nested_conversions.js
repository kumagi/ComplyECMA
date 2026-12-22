/*---
description: jillclimb number_builtin::hooks::nested_conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var i = 120;\nvar a = {\n  valueOf: function() {\n    i -= 1;\n    if (i === 0) return 1n;\n    return Number(a) + 1;\n  },\n};\ntry {\n  Number(a);\n} catch (e) {\n  0;\n}\n"), "120");

;__ce.end(undefined);
