/*---
description: ssrlive/javascript optional_chaining::test_nullish_assign_on_property_and_index
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let o = {}; o.x ??= 9; checkEval(o.x, "9");
});

testCase(1, function () {
let o = {}; o['x'] ??= 11; checkEval(o['x'], "11");
});

;__ce.end(undefined);
