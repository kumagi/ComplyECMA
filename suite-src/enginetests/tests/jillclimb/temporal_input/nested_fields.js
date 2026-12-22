/*---
description: jillclimb temporal_input::nested_fields
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let depth = 128;\nconst input = {\n  get minute() {\n    if (depth > 0) {\n      depth--;\n      return Temporal.PlainTime.from(input).minute;\n    }\n    return 11;\n  },\n};\ntry {\n  Temporal.PlainTime.from(input).minute === 11 && depth === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
