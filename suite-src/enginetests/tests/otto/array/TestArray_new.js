/*---
description: otto array::TestArray_new
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = new Array(null);
            var def = new Array(undefined);
            [ abc.length, abc[0] === null, def.length, def[0] === undefined ]
;

            var abc = new Array(new Number(0));
            var def = new Array(new Number(4294967295));
            checkEval([ abc.length, typeof abc[0], abc[0] == 0, def.length, typeof def[0], def[0] == 4294967295 ], "1,object,true,1,object,true");
        

;__ce.end(undefined);
