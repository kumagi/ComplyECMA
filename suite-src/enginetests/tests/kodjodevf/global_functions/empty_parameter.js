/*---
description: js_interpreter global_functions::empty_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(isNaN(), "true");
});

testCase(1, function () {
checkEval(isFinite(), "false");
});

;__ce.end(undefined);
