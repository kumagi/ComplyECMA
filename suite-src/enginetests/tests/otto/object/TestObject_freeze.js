/*---
description: otto object::TestObject_freeze
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = {a:1,b:2,c:3};
            var frozen = Object.isFrozen(abc);
            Object.freeze(abc);
            abc.b = 5;
            [frozen, Object.isFrozen(abc), abc.b];
;

            var abc = {a:1,b:2,c:3};
            var frozen = Object.isFrozen(abc);
            var caught = false;
            Object.freeze(abc);
            abc.b = 5;
            try {
                Object.defineProperty(abc, "a", {value:4});
            } catch (e) {
                caught = e instanceof TypeError;
            }
            checkEval([frozen, Object.isFrozen(abc), caught, abc.a, abc.b], "false,true,true,1,2");
        
checkEval(Object.freeze.length, "1");
checkEval(Object.freeze.prototype, "undefined");

;__ce.end(undefined);
