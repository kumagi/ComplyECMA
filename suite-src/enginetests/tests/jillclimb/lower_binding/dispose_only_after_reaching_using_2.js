/*---
description: jillclimb lower_binding::dispose_only_after_reaching_using_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let saved;\nfunction f() {\n  saved = () => r;\n  return 1;\n  using r = null;\n}\nf();\ntry {\n  saved();\n} catch (e) {\n  e instanceof ReferenceError;\n}\n"), "true");

;__ce.end(undefined);
