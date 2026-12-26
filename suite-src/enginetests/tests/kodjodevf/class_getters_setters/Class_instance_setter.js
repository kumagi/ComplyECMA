/*---
description: js_interpreter class_getters_setters::Class_instance_setter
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

          set value(newValue) {
            this._value = newValue * 2;
          }
        }

        const instance = new TestClass();
        instance.value = 10;
        checkEval(instance.value, "20");
      

;__ce.end(undefined);
