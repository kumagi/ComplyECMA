/*---
description: lumen tests::string_replace_all_regex
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
'aaa'.replaceAll(/a/g,'b')
;
checkEval('a1b2c3'.replaceAll(/\d/g,'_'), "a_b_c_");
checkEval('aaa'.replaceAll('a','b'), "bbb");
checkEval('a1a2'.replaceAll(/a(\d)/g,'[$1]'), "[1][2]");
});

testCase(1, function () {
checkThrows("TypeError", function () {
'a'.replaceAll(/a/,'b')
});
});

;__ce.end(undefined);
