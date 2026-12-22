/*---
description: jillclimb number_builtin::hooks::parser_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(parseInt(123n, 2) === 1 && Number.parseInt(-123n, 16) === -291, "true");


;__ce.end(undefined);
