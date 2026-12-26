/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_both_data_and_accessor_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            data: 42,
            _value: 10,
            get accessor() { return this._value; }
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 3 &&
          descriptors.data.value === 42 &&
          typeof descriptors.accessor.get === 'function', "true");
        

;__ce.end(undefined);
