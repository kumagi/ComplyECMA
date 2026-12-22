/*---
description: jillclimb regexp::script::replacement_storage_limit
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const re = {\n  flags: \"\",\n  exec() {\n    return { length: 10000000, 0: \"a\" };\n  },\n};\ntry {\n  RegExp.prototype[Symbol.replace].call(re, \"a\", \"b\");\n} catch (e) {\n  42;\n}\n"), "b");

;__ce.end(undefined);
