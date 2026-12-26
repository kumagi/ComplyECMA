/*---
description: js_interpreter private_methods_static_fields::Private_method_calling_another_private_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Calculator {
            #validate(n) {
              return typeof n === 'number';
            }
            
            #add(a, b) {
              if (!this.#validate(a) || !this.#validate(b)) {
                return NaN;
              }
              return a + b;
            }
            
            calculate(a, b) {
              return this.#add(a, b);
            }
          }
          
          const calc = new Calculator();
          checkEval([calc.calculate(5, 3), calc.calculate('a', 'b')], "8,NaN");
        

;__ce.end(undefined);
