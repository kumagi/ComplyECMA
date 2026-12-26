/*---
description: otto number::TestNumber_toString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
new Number(451).toString(1);
        
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
new Number(451).toString(Infinity);
        
});
});

testCase(2, function () {

            new Number(451).toString();
;

            checkEval(new Number(451).toString(10), "451");
        

            checkEval(new Number(451).toString(8), "703");
        

            checkEval(new Number(NaN).toString(), "NaN");
        

            checkEval(new Number(Infinity).toString(), "Infinity");
        

            checkEval(new Number(Infinity).toString(16), "Infinity");
        

            checkEval([
                Number.prototype.toString(undefined),
                new Number().toString(undefined),
                new Number(0).toString(undefined),
                new Number(-1).toString(undefined),
                new Number(1).toString(undefined),
                new Number(Number.NaN).toString(undefined),
                new Number(Number.POSITIVE_INFINITY).toString(undefined),
                new Number(Number.NEGATIVE_INFINITY).toString(undefined)
            ], "0,0,0,-1,1,NaN,Infinity,-Infinity");
        
});

;__ce.end(undefined);
