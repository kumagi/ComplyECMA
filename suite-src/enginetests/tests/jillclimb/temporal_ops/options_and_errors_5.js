/*---
description: jillclimb temporal_ops::options_and_errors_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  Temporal.Duration.from(\"P1M\").add(\"P1D\");\n  false;\n} catch (e) {\n  e instanceof RangeError;\n}\n"), "true");

;__ce.end(undefined);
