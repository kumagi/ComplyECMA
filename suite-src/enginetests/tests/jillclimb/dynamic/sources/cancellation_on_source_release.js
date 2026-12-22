/*---
description: jillclimb dynamic::sources::cancellation_on_source_release
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(\"let x=\");\n} catch (e) {\n  e instanceof SyntaxError && 42;\n}\n"), "42");

;__ce.end(undefined);
