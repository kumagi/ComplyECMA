/*---
description: js_interpreter destructuring_complete::should_support_rest_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const {x, ...rest} = {x: 1, y: 2, z: 3};
          checkEval(rest.y + rest.z, "5");
        

;__ce.end(undefined);
