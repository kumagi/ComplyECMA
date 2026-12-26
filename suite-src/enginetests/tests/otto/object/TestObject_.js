/*---
description: otto object::TestObject_
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = Object.getOwnPropertyDescriptor(Object, "prototype");
            checkEval([ [ typeof Object.prototype, abc.writable, abc.enumerable, abc.configurable ],
            ], "object,false,false,false");
        

;__ce.end(undefined);
