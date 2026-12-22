/*---
description: jillclimb number_builtin::hooks::parser_order_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var log = 0;\nvar b = {\n  valueOf: function() {\n    log = 1;\n    return 10;\n  },\n};\ntry {\n  parseInt(Symbol(), b);\n} catch (e) {\n  log === 0 && e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
