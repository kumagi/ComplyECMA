/*---
description: jillclimb temporal_read::abrupt_reads_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const rev = Proxy.revocable(\n  {},\n  {\n    get() {\n      rev.revoke();\n      return 1;\n    },\n  },\n);\ntry {\n  Temporal.PlainTime.from(rev.proxy);\n  false;\n} catch (e) {\n  e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
