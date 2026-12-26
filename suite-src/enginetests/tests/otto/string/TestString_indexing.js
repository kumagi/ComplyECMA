/*---
description: otto string::TestString_indexing
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new String("abc");
            index = Math.pow(2, 32);
            checkEval([ abc.length, abc[index], abc[index+1], abc[index+2], abc[index+3] ], "3,,,,");
        

;__ce.end(undefined);
