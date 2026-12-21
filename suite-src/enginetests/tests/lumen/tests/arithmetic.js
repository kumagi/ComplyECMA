/*---
description: lumen tests::arithmetic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
1 + 2 * 3
;
checkEval(2 ** 10, "1024");
checkEval(7 % 3, "1");
checkEval('a' + 'b' + 1, "ab1");

;__ce.end(undefined);
