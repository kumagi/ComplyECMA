/*---
description: js_interpreter class_es6_summary::all_new_syntax_parses_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        // Test that all new syntax parses without execution errors
        class ModernClass {
          // Public field declarations
          publicField = "public";
          
          // Private field declarations  
          #privateField = "private";
          
          // Static fields
          static staticField = "static";
          static #privateStaticField = "privateStatic";
          
          // Static initialization block
          static {
            console.log("Static block");
          }
          
          constructor(value) {
            this.publicField = value;
          }
          
          // Private method
          #privateMethod() {
            return "private";
          }
          
          // Getter
          get value() {
            return this.publicField;
          }
          
          // Setter
          set value(newValue) {
            this.publicField = newValue;
          }
          
          // Computed property method name
          ["computed" + "Method"]() {
            return "computed";
          }
        }
        
        // Just creating the class is enough to test parsing
        checkEval("syntax parsing successful", "syntax parsing successful");
      

;__ce.end(undefined);
