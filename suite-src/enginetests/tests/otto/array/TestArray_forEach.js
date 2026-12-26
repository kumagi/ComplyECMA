/*---
description: otto array::TestArray_forEach
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].forEach("abc")
});
});

testCase(1, function () {

            var abc = 0;
            [].forEach(function(value) {
                abc += value;
            });
            abc;
;

            abc = 0;
            var def = [];
            [1,2,3].forEach(function(value, index) {
                abc += value;
                def.push(index);
            });
            checkEval([ abc, def ], "6,0,1,2");
        

            var def = false;
            var abc = function(value, index, object) {
                def = ('[object Math]' === Object.prototype.toString.call(object));
            };

            Math.length = 1;
            Math[0] = 1;
            Array.prototype.forEach.call(Math, abc);
            checkEval(def, "true");
        

            var def = false;
            var abc = function(value, index, object) {
                def = this === Math;
            };

            [11].forEach(abc, Math);
            checkEval(def, "true");
        
});

;__ce.end(undefined);
