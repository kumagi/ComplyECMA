/*---
description: js_interpreter logical_assignment::Logical_assignment_with_computed_property_names
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { foo: null, bar: 0 };
          const key1 = 'foo';
          const key2 = 'bar';
          
          obj[key1] ??= 'replaced';
          obj[key2] ||= 'replaced';
          
          checkEval([obj.foo, obj.bar], "replaced,replaced");
        

;__ce.end(undefined);
