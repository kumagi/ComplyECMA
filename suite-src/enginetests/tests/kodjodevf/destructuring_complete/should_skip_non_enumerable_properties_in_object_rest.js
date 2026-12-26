/*---
description: js_interpreter destructuring_complete::should_skip_non_enumerable_properties_in_object_rest
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let rest;
          const obj = {a: 1, b: 2};
          Object.defineProperty(obj, 'hidden', { value: 3, enumerable: false });
          ({...rest} = obj);
          checkEval(Object.getOwnPropertyDescriptor(rest, 'hidden') === undefined && rest.a + rest.b, "3");
        

;__ce.end(undefined);
