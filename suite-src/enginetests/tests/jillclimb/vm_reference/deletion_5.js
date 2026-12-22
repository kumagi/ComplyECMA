/*---
description: jillclimb vm_reference::deletion_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\ntry {\n  delete \"ab\"[0];\n  false;\n} catch (e) {\n  e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
