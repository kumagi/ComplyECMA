/*---
description: js_interpreter complete_prototype_system::instanceof_with_function_constructors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Person(name) {
            this.name = name;
          }
          var person = new Person("Alice");
          checkEval(person instanceof Person, "true");
        

;__ce.end(undefined);
