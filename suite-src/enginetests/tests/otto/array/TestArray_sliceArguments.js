/*---
description: otto array::TestArray_sliceArguments
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function(){
                return Array.prototype.slice.call(arguments, 1)
            })({}, 1, 2, 3), "1,2,3");
        

;__ce.end(undefined);
