/*---
description: jillclimb vm::bigint::integer_operators_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  2n + {\n    valueOf: function() {\n      throw 42n;\n    },\n  };\n} catch (e) {\n  e === 42n;\n}\n"), "true");

;__ce.end(undefined);
