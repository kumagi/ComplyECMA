/*---
description: otto object::TestObject_preventExtensions
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = new String();
            var def = Object.isExtensible(abc);
            Object.preventExtensions(abc);
            var ghi = false;
            try {
                Object.defineProperty(abc, "0", { value: "~" });
            } catch (err) {
                ghi = err instanceof TypeError;
            }
            [ def, ghi, abc.hasOwnProperty("0"), typeof abc[0] ];
;
checkEval(Object.preventExtensions.length, "1");
checkEval(Object.preventExtensions.prototype, "undefined");

;__ce.end(undefined);
