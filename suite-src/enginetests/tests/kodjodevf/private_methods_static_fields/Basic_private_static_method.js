/*---
description: js_interpreter private_methods_static_fields::Basic_private_static_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Validator {
            static #isValidEmail(email) {
              return email.includes('@');
            }
            
            static validate(email) {
              return Validator.#isValidEmail(email);
            }
          }
          
          checkEval([Validator.validate('test@example.com'), Validator.validate('invalid')], "true,false");
        

;__ce.end(undefined);
