/*---
description: jillclimb vm::bigint::nested_operand_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 520;\nlet x = {\n  valueOf: function() {\n    return --n ? -x : 1n;\n  },\n};\ntry {\n  -x === 1n;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
