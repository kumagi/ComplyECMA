/*---
description: js_interpreter private_methods_static_fields::Private_setter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Temperature {
            #celsius = 0;
            
            set #fahrenheit(f) {
              this.#celsius = (f - 32) * 5 / 9;
            }
            
            get #fahrenheit() {
              return (this.#celsius * 9 / 5) + 32;
            }
            
            setTempF(f) {
              this.#fahrenheit = f;
            }
            
            getTempC() {
              return this.#celsius;
            }
          }
          
          const temp = new Temperature();
          temp.setTempF(32);
          checkEval(Math.round(temp.getTempC()), "0");
        

;__ce.end(undefined);
