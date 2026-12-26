/*---
description: js_interpreter class_computed_properties::computed_property_with_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const prefix = 'get';
        const suffix = 'Value';

        class ComputedProps {
          [prefix + suffix]() {
            return 42;
          }
        }

        const instance = new ComputedProps();
        checkEval(instance.getValue(), "42");
      

;__ce.end(undefined);
