/*---
description: ssrlive/javascript increment_decrement::test_increment_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {x: 10}; ++obj.x; checkEval(obj.x, "11");

;__ce.end(undefined);
