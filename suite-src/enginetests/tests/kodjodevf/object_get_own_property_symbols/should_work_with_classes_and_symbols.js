/*---
description: js_interpreter object_get_own_property_symbols::should_work_with_classes_and_symbols
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s = Symbol('private');
        
        class MyClass {
          constructor() {
            this[s] = 'private value';
            this.public = 'public value';
          }
        }
        
        const instance = new MyClass();
        const symbols = Object.getOwnPropertySymbols(instance);
        
        checkEval(symbols.length === 1 && symbols[0] === s, "true");
      

;__ce.end(undefined);
