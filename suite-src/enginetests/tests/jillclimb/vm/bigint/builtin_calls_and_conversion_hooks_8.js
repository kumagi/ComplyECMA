/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  BigInt({\n    valueOf: function() {\n      throw 12n;\n    },\n  });\n} catch (e) {\n  e === 12n;\n}\n"), "true");

;__ce.end(undefined);
