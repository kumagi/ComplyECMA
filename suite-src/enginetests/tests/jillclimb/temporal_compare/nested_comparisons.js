/*---
description: jillclimb temporal_compare::nested_comparisons
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function compare(n) {\n  if (n === 0) return 0;\n  return Temporal.Duration.compare(\n    { days: n },\n    {\n      get days() {\n        return n + compare(n - 1);\n      },\n    },\n  );\n}\ntry {\n  compare(128);\n} catch (e) {\n  99;\n}\n"), "0");

;__ce.end(undefined);
