/*---
description: otto object::TestObject_getPrototypeOf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = {};
            def = Object.getPrototypeOf(abc);
            ghi = Object.getPrototypeOf(def);
            [abc,def,ghi,ghi+""];
;

            abc = Object.getOwnPropertyDescriptor(Object, "getPrototypeOf");
            checkEval([ abc.value === Object.getPrototypeOf, abc.writable, abc.enumerable, abc.configurable ], "true,true,false,true");
        

;__ce.end(undefined);
