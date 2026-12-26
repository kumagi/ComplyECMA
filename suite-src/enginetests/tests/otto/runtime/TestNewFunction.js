/*---
description: otto runtime::TestNewFunction
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
new 1
        
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
new this
        
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
new {}
        
});
});

testCase(3, function () {

            new Function("return 11")()
;

            abc = 10
            new Function("abc += 1")()
            checkEval(abc, "11");
        

            checkEval(new Function("a", "b", "c", "return b + 2")(10, 11, 12), "13");
        
});

;__ce.end(undefined);
