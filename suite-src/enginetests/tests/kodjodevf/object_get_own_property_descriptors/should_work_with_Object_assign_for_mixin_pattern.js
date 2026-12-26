/*---
description: js_interpreter object_get_own_property_descriptors::should_work_with_Object_assign_for_mixin_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const mixin = {
            _value: 0,
            get value() { return this._value; },
            set value(v) { this._value = v; },
            increment() { this._value++; }
          };
          
          const target = {};
          Object.defineProperties(
            target,
            Object.getOwnPropertyDescriptors(mixin)
          );
          
          target.value = 5;
          target.increment();
          checkEval(target.value === 6, "true");
        

;__ce.end(undefined);
