/*---
description: jillclimb number_builtin::hooks::parser_order_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var log = 0;\nvar a = {\n  toString: function() {\n    throw 23;\n  },\n};\nvar b = {\n  valueOf: function() {\n    log = 1;\n    return 16;\n  },\n};\ntry {\n  parseInt(a, b);\n} catch (e) {\n  log === 0 && e === 23;\n}\n"), "true");

;__ce.end(undefined);
