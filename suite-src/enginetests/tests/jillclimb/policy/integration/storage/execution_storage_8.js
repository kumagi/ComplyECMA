/*---
description: jillclimb policy::integration::storage::execution_storage_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  eval(\"let n=21; n*2\") === 42;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
