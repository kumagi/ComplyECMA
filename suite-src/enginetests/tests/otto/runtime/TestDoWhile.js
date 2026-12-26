/*---
description: otto runtime::TestDoWhile
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            limit = 4;
            result = 0;
            do { 
                result = result + 1;
                limit = limit - 1;
            } while (limit);
            result;
;

            result = eval("do {abc=1; break; abc=2;} while (0);");
            checkEval([ result, abc ], "1,1");
        

;__ce.end(undefined);
