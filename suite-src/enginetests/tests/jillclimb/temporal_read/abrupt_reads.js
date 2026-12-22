/*---
description: jillclimb temporal_read::abrupt_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let count = 0;\nconst t = {};\nObject.defineProperty(t, \"hour\", {\n  value: 1,\n  writable: false,\n  configurable: false,\n});\nconst p = new Proxy(t, {\n  get() {\n    count++;\n    return 2;\n  },\n});\ntry {\n  Temporal.PlainTime.from(p);\n  false;\n} catch (e) {\n  count === 1 && e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
