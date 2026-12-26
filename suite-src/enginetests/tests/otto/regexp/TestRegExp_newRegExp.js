/*---
description: otto regexp::TestRegExp_newRegExp
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            Math.toString();
            var abc = new RegExp(Math,eval("\"g\""));
            checkEval([ abc, abc.global ], "/[object Math]/g,true");
        

;__ce.end(undefined);
