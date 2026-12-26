/*---
description: otto runtime::Test_instanceof
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
abc = {} instanceof "abc";
        
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
"xyzzy" instanceof Math;
        
});
});

testCase(2, function () {

            abc = {} instanceof Object;
;

            checkEval(abc = "abc" instanceof Object, "false");
        
});

;__ce.end(undefined);
