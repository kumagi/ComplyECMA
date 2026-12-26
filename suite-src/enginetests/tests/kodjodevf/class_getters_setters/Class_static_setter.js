/*---
description: js_interpreter class_getters_setters::Class_static_setter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class TestClass {
          static get value() {
            return TestClass._staticValue || 0;
          }

          static set value(newValue) {
            TestClass._staticValue = newValue + 1;
          }
        }

        TestClass.value = 5;
        checkEval(TestClass.value, "6");
      

;__ce.end(undefined);
