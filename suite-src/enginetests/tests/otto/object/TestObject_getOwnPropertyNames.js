/*---
description: otto object::TestObject_getOwnPropertyNames
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.getOwnPropertyNames({ abc:undefined, def:undefined })
;

            var ghi = Object.create(
                {
                    abc: undefined,
                    def: undefined
                },
                {
                    ghi: { value: undefined, enumerable: true },
                    jkl: { value: undefined, enumerable: false }
                }
            );
            checkEval(Object.getOwnPropertyNames(ghi), "ghi,jkl");
        

;__ce.end(undefined);
