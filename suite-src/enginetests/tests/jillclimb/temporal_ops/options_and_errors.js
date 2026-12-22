/*---
description: jillclimb temporal_ops::options_and_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const d = Temporal.PlainDate.from(\"2024-02-29\");\nlet reads = \"\";\nconst input = {\n  get years() {\n    reads += \"Y\";\n    return 1;\n  },\n};\nconst opts = {\n  get overflow() {\n    reads += \"O\";\n    return {\n      toString() {\n        reads += \"C\";\n        return \"reject\";\n      },\n    };\n  },\n};\ntry {\n  d.add(input, opts);\n  false;\n} catch (e) {\n  e instanceof RangeError && reads === \"YOC\";\n}\n"), "true");

;__ce.end(undefined);
