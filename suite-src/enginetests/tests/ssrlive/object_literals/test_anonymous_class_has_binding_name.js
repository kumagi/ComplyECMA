/*---
description: ssrlive/javascript object_literals::test_anonymous_class_has_binding_name
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let c = class {};
            let d = Object.getOwnPropertyDescriptor(c, 'name');
            checkEval(d.value === 'c' && d.enumerable === false && d.writable === false && d.configurable === true, "true");
        

;__ce.end(undefined);
