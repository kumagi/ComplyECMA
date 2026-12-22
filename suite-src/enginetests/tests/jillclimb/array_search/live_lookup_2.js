/*---
description: jillclimb array_search::live_lookup_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let t = {},\n  n = 0,\n  p = new Proxy(\n    { length: 2 },\n    {\n      has() {\n        throw t;\n      },\n      get(o, k) {\n        n++;\n        return o[k];\n      },\n    },\n  );\ntry {\n  Array.prototype.lastIndexOf.call(p, 2);\n  false;\n} catch (e) {\n  e === t && n === 1;\n}\n"), "true");

;__ce.end(undefined);
