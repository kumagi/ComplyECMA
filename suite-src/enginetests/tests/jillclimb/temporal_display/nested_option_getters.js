/*---
description: jillclimb temporal_display::nested_option_getters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const t = new Temporal.PlainTime(1, 2, 3);\nlet depth = 128;\nconst opts = {\n  get smallestUnit() {\n    if (depth > 0) {\n      depth -= 1;\n      t.toString(opts);\n    }\n    return \"minute\";\n  },\n};\ntry {\n  t.toString(opts) === \"01:02\" && depth === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
