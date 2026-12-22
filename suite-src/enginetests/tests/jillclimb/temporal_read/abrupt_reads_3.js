/*---
description: jillclimb temporal_read::abrupt_reads_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const d = new Temporal.PlainDate(2024, 1, 2);\ntry {\n  Temporal.PlainDate.from(new Proxy(d, {}));\n  false;\n} catch (e) {\n  e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
