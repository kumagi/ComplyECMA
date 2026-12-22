/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  Number({\n    valueOf: function() {\n      throw 12n;\n    },\n  });\n} catch (e) {\n  e === 12n;\n}\n"), "true");

;__ce.end(undefined);
