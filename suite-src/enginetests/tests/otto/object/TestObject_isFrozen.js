/*---
description: otto object::TestObject_isFrozen
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.isFrozen(Object.preventExtensions({a:1}))
;
checkEval(Object.isFrozen({}), "false");

            var abc = {};
            Object.defineProperty(abc, "def", {
                value: "def",
                writable: true,
                configurable: false
            });
            Object.preventExtensions(abc);
            checkEval(!Object.isFrozen(abc), "true");
        
checkEval(Object.isFrozen.length, "1");
checkEval(Object.isFrozen.prototype, "undefined");

;__ce.end(undefined);
