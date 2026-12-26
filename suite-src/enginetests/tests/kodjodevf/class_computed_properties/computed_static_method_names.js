/*---
description: js_interpreter class_computed_properties::computed_static_method_names
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const staticMethod = 'create';

        class Factory {
          static [staticMethod](value) {
            return new Factory(value);
          }

          constructor(value) {
            this.value = value;
          }
        }

        const instance = Factory.create('test');
        checkEval(instance.value, "test");
      

;__ce.end(undefined);
