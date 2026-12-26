/*---
description: js_interpreter destructuring_complete::should_support_object_rest_from_string_primitives
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let rest;
          ({...rest} = 'foo');
          checkEval(rest[0] + rest[1] + rest[2], "foo");
        

;__ce.end(undefined);
