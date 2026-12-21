/*---
description: lumen tests::bigint_relational_compare_is_exact
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(9007199254740992000n <= 9007199254740991999n)
;
checkEval(String(9007199254740993n > 9007199254740992), "true");
checkEval(String(1n < 1.5), "true");
checkEval(String('9007199254740992001' < 9007199254740992002n), "true");

;__ce.end(undefined);
