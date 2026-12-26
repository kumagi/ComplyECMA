/*---
description: otto otto::TestArrayLiteral
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([ 1, , 3.14159 ], "1,,3.14159");
        

;__ce.end(undefined);
