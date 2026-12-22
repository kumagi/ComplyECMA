/*---
description: jillclimb frames::providers::language_call_limit
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function add(n) {\n  return n ? 1 + add(n - 1) : 0;\n}\ntry {\n  add(8);\n} catch (e) {\n  e instanceof RangeError && e.message === \"call depth limit reached\";\n}\n"), "8");

;__ce.end(undefined);
