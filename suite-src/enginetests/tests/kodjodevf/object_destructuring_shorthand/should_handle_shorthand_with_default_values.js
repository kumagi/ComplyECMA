/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_with_default_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {x: 5};
        const fn = ({x = 0, y = 10}) => x + y;
        checkEval(fn(obj), "15");
      

;__ce.end(undefined);
