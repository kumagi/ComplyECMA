/*---
description: jillclimb vm_reference::property_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 520;\nlet obj = { p: \"p\" };\nlet k = {\n  toString: function() {\n    return --n ? obj[k] : \"p\";\n  },\n};\ntry {\n  obj[k] === \"p\";\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
