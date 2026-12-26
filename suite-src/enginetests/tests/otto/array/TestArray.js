/*---
description: otto array::TestArray
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
[].length = 3.14159;
        
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
new Array(3.14159);
        
});
});

testCase(2, function () {

            var abc = [ undefined, "Nothing happens." ];
            abc.length;
;

            abc = ""+[0, 1, 2, 3];
            def = [].toString();
            ghi = [null, 4, "null"].toString();
            checkEval([ abc, def, ghi ], "0,1,2,3,,,4,null");
        
checkEval(new Array(0).length, "0");
checkEval(new Array(11).length, "11");
checkEval(new Array(11, 1).length, "2");

            abc = [0, 1, 2, 3];
            abc.xyzzy = "Nothing happens.";
            delete abc[1];
            var xyzzy = delete abc.xyzzy;
            checkEval([ abc, xyzzy, abc.xyzzy ], "0,,2,3,true,");
        

            var abc = [0, 1, 2, 3, 4];
            abc.length = 2;
            checkEval(abc, "0,1");
        

            Object.defineProperty(Array.prototype, "0", {
                value: 100,
                writable: false,
                configurable: true
            });
            abc = [101];
            checkEval(abc.hasOwnProperty("0") && abc[0] === 101, "true");
        

            abc = [,,undefined];
            checkEval([ abc.hasOwnProperty(0), abc.hasOwnProperty(1), abc.hasOwnProperty(2) ], "false,false,true");
        

            abc = Object.getOwnPropertyDescriptor(Array, "prototype");
            checkEval([   [ typeof Array.prototype ],
                [ abc.writable, abc.enumerable, abc.configurable ] ], "object,false,false,false");
        
});

;__ce.end(undefined);
