/*---
description: jillclimb array_builtin::public::constructor_prototype_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let tag = {},\n  ctor = new Proxy(function() {}, {\n    get() {\n      throw tag;\n    },\n  });\ntry {\n  Reflect.construct(Array, [-1], ctor);\n  false;\n} catch (e) {\n  e === tag;\n}\n"), "true");

;__ce.end(undefined);
