/*---
description: njs unit::An_object_valueOf_toString_methods_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(({valueOf:()=>0xf}) == 0xf, "true");
});

testCase(2, function () {
checkEval(0xf == ({valueOf:()=>0xf}), "true");
});

testCase(3, function () {
checkEval(({valueOf:()=>'0xf'}) == 0xf, "true");
});

testCase(4, function () {
checkEval(0xf == ({valueOf:()=>'0xf'}), "true");
});

testCase(5, function () {
checkEval(({valueOf:()=>0xf}) == '0xf', "true");
});

testCase(6, function () {
checkEval('0xf' == ({valueOf:()=>0xf}), "true");
});

;__ce.end(undefined);
