/*---
description: otto object::TestObject_new
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([ new Object("abc"), new Object(2+2) ], "abc,4");
        

;__ce.end(undefined);
