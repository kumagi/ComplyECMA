/*---
description: otto array::TestArray_defineOwnProperty
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var abc = [];
            var exception;
            Object.defineProperty(abc, "length", {
                writable: false
            });
            Object.defineProperty(abc, "length", {
                writable: true
            });
        
});
});

testCase(1, function () {

            var abc = [];
            Object.defineProperty(abc, "length", {
                writable: false
            });
            checkEval(abc.length, "0");
        
});

;__ce.end(undefined);
