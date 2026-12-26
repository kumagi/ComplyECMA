/*---
description: ssrlive/javascript optional_chaining::test_new_target_optional_call_runtime
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const newTargetContext = (function() { return this; })();
            let called = false;
            let context = null;
            function Base() { called = true; context = this; }
            function Foo() { new.target?.(); }
            Reflect.construct(Foo, [], Base);
            checkEval([context === newTargetContext, called].join(','), "true,true");
        

;__ce.end(undefined);
