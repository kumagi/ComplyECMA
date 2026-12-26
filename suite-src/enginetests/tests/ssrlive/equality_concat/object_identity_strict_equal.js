/*---
description: ssrlive/javascript equality_concat::object_identity_strict_equal
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = {}; let b = a; checkEval(a === b, "true");

;__ce.end(undefined);
