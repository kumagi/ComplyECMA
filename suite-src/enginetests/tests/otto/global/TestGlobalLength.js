/*---
description: otto global::TestGlobalLength
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([ Object.length, Function.length, RegExp.length, Math.length ], "1,1,2,");
        

;__ce.end(undefined);
