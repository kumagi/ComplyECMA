/*---
description: js_interpreter class_getters_setters::Class_instance_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class TestClass {
          constructor() {
            this._value = 42;
          }

          get value() {
            return this._value;
          }
        }

        const instance = new TestClass();
        checkEval(instance.value, "42");
      

;__ce.end(undefined);
