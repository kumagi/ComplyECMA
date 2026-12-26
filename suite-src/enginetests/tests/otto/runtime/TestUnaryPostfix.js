/*---
description: otto runtime::TestUnaryPostfix
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var result = 0;
            result++;
            [ result++, result ];
;

            result = 0;
            result--;
            checkEval([ result--, result ], "-1,-2");
        

            var object = { valueOf: function() { return 1; } };
            result = object++;
            checkEval([ result, typeof result ], "1,number");
        

            var object = { valueOf: function() { return 1; } };
            result = object--
            checkEval([ result, typeof result ], "1,number");
        

;__ce.end(undefined);
