/*---
description: js_interpreter class_computed_properties::simple_computed_method_name
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class MyClass {
          ['greet']() {
            return 'Hello World';
          }
        }

        const instance = new MyClass();
        checkEval(instance.greet(), "Hello World");
      

;__ce.end(undefined);
