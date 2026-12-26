/*---
description: js_interpreter private_methods_static_fields::Static_field_accessed_in_instance_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Product {
            static taxRate = 0.2;
            
            constructor(price) {
              this.price = price;
            }
            
            getTotalPrice() {
              return this.price * (1 + Product.taxRate);
            }
          }
          
          const product = new Product(100);
          checkEval(product.getTotalPrice(), "120");
        

;__ce.end(undefined);
