/*---
description: ssrlive/javascript object_literals::test_getter_setter_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {
                _value: 0,
                get value() { return this._value; },
                set value(v) { this._value = v * 2; }
            };
            obj.value = 5;
            checkEval(obj.value, "10");
        

;__ce.end(undefined);
