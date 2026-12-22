/*---
description: jillclimb lower_resource::resource::return_through_disposal_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function g() {\n  using x = {\n    [Symbol.dispose]() {\n      throw 19;\n    },\n  };\n  return 5;\n}\ntry {\n  g();\n} catch (e) {\n  e;\n}\n"), "19");

;__ce.end(undefined);
