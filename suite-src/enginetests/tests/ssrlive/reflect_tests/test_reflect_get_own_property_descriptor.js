/*---
description: ssrlive/javascript reflect_tests::test_reflect_get_own_property_descriptor
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var o = {};
            Object.defineProperty(o, 'a', { get: function(){ return 7; }, enumerable: true });
            var d = Reflect.getOwnPropertyDescriptor(o, 'a');
            checkEval([typeof d.get === 'function', d.enumerable, d.configurable].toString(), "true,true,false");
        

;__ce.end(undefined);
