/*---
description: otto array::TestArray_map
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].map("abc")
});
});

testCase(1, function () {
[].map(function() { return 1 }).length
;
checkEval([1,2,3].map(function(value) { return value * value }), "1,4,9");
checkEval([1,2,3].map(function(value) { return 1 }), "1,1,1");

            var abc = function(value, index, object) {
                return ('[object Math]' === Object.prototype.toString.call(object));
            };

            Math.length = 1;
            Math[0] = 1;
            checkEval(Array.prototype.map.call(Math, abc)[0], "true");
        

            var abc = function(value, index, object) {
                return this === Math;
            };

            checkEval([11].map(abc, Math)[0], "true");
        
});

;__ce.end(undefined);
