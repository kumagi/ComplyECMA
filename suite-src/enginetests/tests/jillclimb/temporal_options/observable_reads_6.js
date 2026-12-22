/*---
description: jillclimb temporal_options::observable_reads_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const i = new Temporal.Instant(0n);\ntry {\n  i.until(i, {\n    largestUnit: \"day\",\n    get smallestUnit() {\n      throw 47;\n    },\n  });\n  false;\n} catch (e) {\n  e === 47;\n}\n"), "true");

;__ce.end(undefined);
