/*---
description: ssrlive/javascript functions::test_arrow_function_block_body
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let test = x => { let y = x + 1; return y * 2; }; checkEval(test(3), "8");

;__ce.end(undefined);
