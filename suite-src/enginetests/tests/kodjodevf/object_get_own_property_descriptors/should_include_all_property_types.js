/*---
description: js_interpreter object_get_own_property_descriptors::should_include_all_property_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            regular: 1,
            _backing: 0,
            get computed() { return this._backing * 2; },
            set computed(v) { this._backing = v / 2; }
          };
          Object.defineProperty(obj, 'secret', {
            value: 42,
            enumerable: false
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 4, "true");
        

;__ce.end(undefined);
