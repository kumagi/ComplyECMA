/*---
description: otto array::TestArray_some
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].some("abc")
});
});

testCase(1, function () {
[].some(function() { return true })
;
checkEval([1,2,3].some(function() { return false }), "false");
checkEval([1,2,3].some(function() { return true }), "true");
checkEval([1,2,3].some(function(_, index) { if (index === 1) return true }), "true");

            var abc = function(value, index, object) {
                return ('[object Math]' !== Object.prototype.toString.call(object));
            };

            Math.length = 1;
            Math[0] = 1;
            checkEval(!Array.prototype.some.call(Math, abc), "true");
        

            var abc = function(value, index, object) {
                return this === Math;
            };

            checkEval([11].some(abc, Math), "true");
        

            var abc = function(value, index, object) {
                return Math;
            };

            checkEval([11].some(abc), "true");
        
});

;__ce.end(undefined);
