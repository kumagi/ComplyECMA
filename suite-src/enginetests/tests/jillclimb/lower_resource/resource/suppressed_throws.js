/*---
description: jillclimb lower_resource::resource::suppressed_throws
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let a = {}, b = {};\na[Symbol.dispose] = () => missing;\nb[Symbol.dispose] = () => null.x;\nSuppressedError = null;\ntry {\n  using x = a, y = b;\n  throw 17;\n} catch (e) {\n  e.error.name === \"ReferenceError\" && e.suppressed.error.name === \"TypeError\"\n    ? e.suppressed.suppressed\n    : 0;\n}\n"), "17");

;__ce.end(undefined);
