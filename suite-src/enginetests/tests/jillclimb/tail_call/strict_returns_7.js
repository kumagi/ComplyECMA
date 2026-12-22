/*---
description: jillclimb tail_call::strict_returns_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nfunction f(n) {\n  if (n) return f(n - 1);\n  throw 7;\n}\ntry {\n  f(128);\n} catch (x) {\n  x;\n}\n"), "7");

;__ce.end(undefined);
