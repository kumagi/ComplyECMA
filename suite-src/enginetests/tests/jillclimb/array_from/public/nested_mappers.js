/*---
description: jillclimb array_from::public::nested_mappers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function f(n) {\n  let items = [2, 3];\n  let a = Array.from(items, function(x, i) {\n    return i === 0 && n > 0 ? f(n - 1) : x;\n  });\n  return a[0] + a[1];\n}\ntry {\n  f(130);\n} catch (e) {\n  0;\n}\n"), "395");

;__ce.end(undefined);
