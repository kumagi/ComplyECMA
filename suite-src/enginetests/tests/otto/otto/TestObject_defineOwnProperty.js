/*---
description: otto otto::TestObject_defineOwnProperty
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var object = {};

            var descriptor = new Boolean(false);
            descriptor.configurable = true;

            Object.defineProperties(object, {
                property: descriptor
            });

            var abc = object.hasOwnProperty("property");
            delete object.property;
            var def = object.hasOwnProperty("property");

            [ abc, def ];
;

            var object = [0, 1, 2];
            Object.defineProperty(object, "0", {
                value: 42,
                writable: false,
                enumerable: false,
                configurable: false
            });
            var abc = Object.getOwnPropertyDescriptor(object, "0");
            checkEval([ abc.value, abc.writable, abc.enumerable, abc.configurable ], "42,false,false,false");
        

            var abc = { "xyzzy": 42 };
            var def = Object.defineProperties(abc, "");
            checkEval(abc === def, "true");
        

;__ce.end(undefined);
