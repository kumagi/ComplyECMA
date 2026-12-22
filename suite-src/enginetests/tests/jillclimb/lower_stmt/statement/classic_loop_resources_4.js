/*---
description: jillclimb lower_stmt::statement::classic_loop_resources_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0, r = {};\nr[Symbol.dispose] = () => n++;\ntry {\n  for (using x = r, y = missing;;) break;\n} catch (e) {\n  e.name === \"ReferenceError\" ? n : 0;\n}\n"), "1");

;__ce.end(undefined);
