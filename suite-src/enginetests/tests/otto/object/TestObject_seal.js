/*---
description: otto object::TestObject_seal
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = {a:1,b:1,c:3};
            var sealed = Object.isSealed(abc);
            Object.seal(abc);
            [sealed, Object.isSealed(abc)];
;

            var abc = {a:1,b:1,c:3};
            var sealed = Object.isSealed(abc);
            var caught = false;
            Object.seal(abc);
            abc.b = 5;
            Object.defineProperty(abc, "a", {value:4});
            try {
                Object.defineProperty(abc, "a", {value:42,enumerable:false});
            } catch (e) {
                caught = e instanceof TypeError;
            }
            checkEval([sealed, Object.isSealed(abc), caught, abc.a, abc.b], "false,true,true,4,5");
        
checkEval(Object.seal.length, "1");
checkEval(Object.seal.prototype, "undefined");

;__ce.end(undefined);
