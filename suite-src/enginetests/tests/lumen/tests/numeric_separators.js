/*---
description: lumen tests::numeric_separators
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
1_000
;
checkEval(0x1_0, "16");
checkEval(1_0.0_1, "10.01");
checkEval(1_0e1_0, "100000000000");
checkEval(0b1_0, "2");
checkEval(123_456n, "123456");

;__ce.end(undefined);
