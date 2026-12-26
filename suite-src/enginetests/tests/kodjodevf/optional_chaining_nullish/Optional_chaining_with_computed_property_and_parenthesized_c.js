/*---
description: js_interpreter optional_chaining_nullish::Optional_chaining_with_computed_property_and_parenthesized_c
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {
          method() { return this.value; },
          value: 42
        };
        checkEval((obj?.['method'])(), "42");
      

;__ce.end(undefined);
