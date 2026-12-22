/*---
description: jillclimb view_reference::delete_element_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nlet a = new Uint8Array(1);\ntry {\n  delete a[-0];\n  false;\n} catch (e) {\n  e instanceof TypeError && delete a[1];\n}\n"), "true");

;__ce.end(undefined);
