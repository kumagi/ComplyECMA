/*---
description: jillclimb temporal_read::nested_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let count = 64;\nconst bag = new Proxy(\n  {},\n  {\n    get(t, k, r) {\n      if (k === \"hour\") {\n        if (count > 0) {\n          count--;\n          return Temporal.PlainTime.from(r).hour;\n        }\n        return 13;\n      }\n    },\n  },\n);\ntry {\n  Temporal.PlainTime.from(bag).hour === 13 && count === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
