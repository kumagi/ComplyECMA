/*---
description: js_interpreter private_methods_static_fields::Private_method_with_private_field
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class BankAccount {
            #balance = 0;
            
            #isValidAmount(amount) {
              return amount > 0;
            }
            
            deposit(amount) {
              if (this.#isValidAmount(amount)) {
                this.#balance += amount;
                return true;
              }
              return false;
            }
            
            getBalance() {
              return this.#balance;
            }
          }
          
          const account = new BankAccount();
          account.deposit(100);
          account.deposit(-50);
          checkEval(account.getBalance(), "100");
        

;__ce.end(undefined);
