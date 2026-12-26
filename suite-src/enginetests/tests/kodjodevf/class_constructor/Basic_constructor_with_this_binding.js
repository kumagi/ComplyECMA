/*---
description: js_interpreter class_constructor::Basic_constructor_with_this_binding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Person {
          constructor(name, age) {
            this.name = name;
            this.age = age;
          }
        }
        
        var person = new Person("Alice", 30);
        checkEval(person.name + " " + person.age, "Alice 30");
      

;__ce.end(undefined);
