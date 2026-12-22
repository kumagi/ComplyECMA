/*---
description: jillclimb reflect_builtin::proxy::inherited_write_outcomes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let receiver = new Proxy(\n  {},\n  {\n    defineProperty() {\n      return false;\n    },\n  },\n);\nlet home = {\n  write() {\n    \"use strict\";\n    super.x = 1;\n  },\n};\nlet rejected = !Reflect.set({}, \"x\", 1, receiver);\ntry {\n  home.write.call(receiver);\n  false;\n} catch (e) {\n  rejected && e instanceof TypeError && !Object.hasOwn(receiver, \"x\");\n}\n"), "true");

;__ce.end(undefined);
