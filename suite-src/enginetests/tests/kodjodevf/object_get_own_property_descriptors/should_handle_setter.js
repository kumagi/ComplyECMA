/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_setter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            _value: 10,
            set value(v) { this._value = v; }
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(typeof descriptors.value.set === 'function' &&
          descriptors.value.get === undefined, "true");
        

;__ce.end(undefined);
