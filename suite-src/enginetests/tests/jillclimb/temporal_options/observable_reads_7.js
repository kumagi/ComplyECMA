/*---
description: jillclimb temporal_options::observable_reads_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const z = new Temporal.ZonedDateTime(0n, \"UTC\");\ntry {\n  z.until(z.withCalendar(\"gregory\"), {\n    get largestUnit() {\n      throw 48;\n    },\n  });\n  false;\n} catch (e) {\n  e instanceof RangeError;\n}\n"), "true");

;__ce.end(undefined);
