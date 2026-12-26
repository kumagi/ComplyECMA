/*---
description: otto panic::Test_panic
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var abc = [];
            Object.defineProperty(abc, "0", { writable: false });
            Object.defineProperty(abc, "0", { value: false, writable: false });
        
});
});

testCase(1, function () {

            var abc = [];
            Object.defineProperty(abc, "0", { writable: false });
            Object.defineProperty(abc, "0", { writable: false });
            "0" in abc;
;

            var abc = 0x0410;
            var def = String.fromCharCode(abc);
            checkEval(new RegExp("\\c" + def).exec(def), "null");
        

		    new RegExp("\\u0000");
            checkEval(new RegExp("\\undefined").test("undefined"), "true");
        
});

;__ce.end(undefined);
