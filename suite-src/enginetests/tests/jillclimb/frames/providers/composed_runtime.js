/*---
description: jillclimb frames::providers::composed_runtime
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function double(n) {\n  return n * 2;\n}\nfunction* g() {\n  yield double(20);\n  return 2;\n}\ntry {\n  let it = g();\n  it.next().value + it.next().value;\n} catch (e) {\n  -1;\n}\n"), "42");

;__ce.end(undefined);
