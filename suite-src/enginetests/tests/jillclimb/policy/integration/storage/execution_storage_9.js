/*---
description: jillclimb policy::integration::storage::execution_storage_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  /(a+|bb)c+/.test(\"abbc\");\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
