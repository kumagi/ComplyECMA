/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            _value: 10,
            get value() { return this._value; }
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(typeof descriptors.value.get === 'function' &&
          descriptors.value.set === undefined, "true");
        

;__ce.end(undefined);
