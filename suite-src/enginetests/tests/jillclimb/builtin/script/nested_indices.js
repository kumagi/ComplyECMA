/*---
description: jillclimb builtin::script::nested_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const ranges = new Intl.Segmenter().segment(\"ab\");\nfunction index(n) {\n  if (!n) return 1;\n  return ranges.containing({\n    valueOf() {\n      return index(n - 1);\n    },\n  }).index;\n}\ntry {\n  index(64) === 1;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
