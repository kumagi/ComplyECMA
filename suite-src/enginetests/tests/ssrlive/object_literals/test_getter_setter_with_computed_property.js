/*---
description: ssrlive/javascript object_literals::test_getter_setter_with_computed_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {
                _data: {},
                get data() { return this._data; },
                set data(value) { this._data = { processed: value * 10 }; }
            };
            obj.data = 3;
            checkEval(obj.data.processed, "30");
        

;__ce.end(undefined);
