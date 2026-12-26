/*---
description: ssrlive/javascript equality_concat::strict_inequality_uses_strict_equality_semantics
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(10 !== 10 || 10 !== '10', "true");

;__ce.end(undefined);
