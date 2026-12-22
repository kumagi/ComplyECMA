/*---
description: jillclimb array_join::public::nested_storage
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 80;\nlet p = {\n  toString: function() {\n    return --n ? [2, p].join(\"\") : \"x\";\n  },\n};\ntry {\n  [2, p].join(\"\").length === 81;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
