/*---
description: ssrlive/javascript reflect_tests::test_object_define_property_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var o = {};
            Object.defineProperty(o, 'a', { value: 1 });
            var d = Object.getOwnPropertyDescriptor(o, 'a');
            checkEval([d.value === 1, d.writable, d.enumerable, d.configurable].toString(), "true,false,false,false");
        

;__ce.end(undefined);
