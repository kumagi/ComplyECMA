/*---
description: js_interpreter private_methods_static_fields::Inheritance_with_private_members
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Base {
            #basePrivate = 'base';
            
            #getBasePrivate() {
              return this.#basePrivate;
            }
            
            getBase() {
              return this.#getBasePrivate();
            }
          }
          
          class Derived extends Base {
            #derivedPrivate = 'derived';
            
            #getDerivedPrivate() {
              return this.#derivedPrivate;
            }
            
            getBoth() {
              return this.getBase() + '-' + this.#getDerivedPrivate();
            }
          }
          
          const obj = new Derived();
          checkEval(obj.getBoth(), "base-derived");
        

;__ce.end(undefined);
