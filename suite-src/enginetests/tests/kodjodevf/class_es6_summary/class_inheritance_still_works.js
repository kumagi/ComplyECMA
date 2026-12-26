/*---
description: js_interpreter class_es6_summary::class_inheritance_still_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class BaseClass {
          constructor(name) {
            this.name = name;
          }
          
          getName() {
            return this.name;
          }
        }
        
        class DerivedClass extends BaseClass {
          constructor(name, age) {
            super(name);
            this.age = age;
          }
          
          getInfo() {
            return this.getName() + " is " + this.age;
          }
        }
        
        let derived = new DerivedClass("Alice", 25);
        checkEval(derived.getInfo(), "Alice is 25");
      

;__ce.end(undefined);
