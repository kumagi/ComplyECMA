/*---
description: lumen tests::string_normalize_forms
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
'\u0041\u030A'.normalize('NFC')
;
checkEval('\u00C5'.normalize('NFD').length.toString(), "2");
checkEval('\uFB01'.normalize('NFKD'), "fi");
checkEval('각'.normalize('NFD').length.toString(), "3");
checkEval('ḍ̇'.normalize('NFC'), "ḍ̇");
});

testCase(1, function () {
checkThrows("RangeError", function () {
'a'.normalize('NFX')
});
});

;__ce.end(undefined);
