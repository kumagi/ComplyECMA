/*---
description: lumen tests::string_trim_feff
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'\uFEFF abc \uFEFF'.trim()
;
checkEval('\uFEFF5'.trimStart(), "5");
checkEval(Number('\uFEFF42'), "42");
checkEval(parseInt('\uFEFF10'), "10");

;__ce.end(undefined);
