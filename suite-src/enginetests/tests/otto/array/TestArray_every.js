/*---
description: otto array::TestArray_every
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].every()
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
[].every("abc")
});
});

testCase(2, function () {
[].every(function() { return false })
;
checkEval([1,2,3].every(function() { return false }), "false");
checkEval([1,2,3].every(function() { return true }), "true");
checkEval([1,2,3].every(function(_, index) { if (index === 1) return true }), "false");

            var abc = function(value, index, object) {
                return ('[object Math]' !== Object.prototype.toString.call(object));
            };

            Math.length = 1;
            Math[0] = 1;
            checkEval(!Array.prototype.every.call(Math, abc), "true");
        

            var def = false;

            var abc = function(value, index, object) {
                def = true;
                return this === Math;
            };

            checkEval([11].every(abc, Math) && def, "true");
        

            var def = false;

            var abc = function(value, index, object) {
                def = true;
                return Math;
            };

            checkEval([11].every(abc) && def, "true");
        
});

;__ce.end(undefined);
