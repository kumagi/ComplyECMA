/*---
description: jillclimb object_environment::protected_methods_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0,\n  x = 7,\n  o = Object.create(new Proxy(\n    {},\n    {\n      has() {\n        ++n;\n        return false;\n      },\n      get() {\n        throw 1;\n      },\n    },\n  ));\nwith (o) x === 7 && n === 2;\n"), "true");

;__ce.end(undefined);
