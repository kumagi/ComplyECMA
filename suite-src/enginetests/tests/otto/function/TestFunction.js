/*---
description: otto function::TestFunction
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = Object.getOwnPropertyDescriptor(Function, "prototype");
            checkEval([   [ typeof Function.prototype, typeof Function.prototype.length, Function.prototype.length ],
                [ abc.writable, abc.enumerable, abc.configurable ] ], "function,number,0,false,false,false");
        

;__ce.end(undefined);
