/*---
description: js_interpreter private_methods_static_fields::All_features_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class SecureCounter {
            // Private instance field
            #value = 0;
            
            // Private static field
            static #totalInstances = 0;
            
            // Public static field
            static maxValue = 100;
            
            constructor(initial) {
              this.#value = initial || 0;
              SecureCounter.#totalInstances++;
            }
            
            // Private instance method
            #isAtMax() {
              return this.#value >= SecureCounter.maxValue;
            }
            
            // Public instance method using private method
            increment() {
              if (!this.#isAtMax()) {
                this.#value++;
                return true;
              }
              return false;
            }
            
            // Public instance getter
            get value() {
              return this.#value;
            }
            
            // Private static method
            static #validateInitial(val) {
              return val >= 0 && val <= SecureCounter.maxValue;
            }
            
            // Public static method using private static field and method
            static create(initial) {
              if (SecureCounter.#validateInitial(initial)) {
                return new SecureCounter(initial);
              }
              return null;
            }
            
            static getInstanceCount() {
              return SecureCounter.#totalInstances;
            }
          }
          
          const c1 = SecureCounter.create(50);
          const c2 = SecureCounter.create(75);
          c1.increment();
          c1.increment();
          
          checkEval([c1.value, c2.value, SecureCounter.getInstanceCount()], "52,75,2");
        

;__ce.end(undefined);
