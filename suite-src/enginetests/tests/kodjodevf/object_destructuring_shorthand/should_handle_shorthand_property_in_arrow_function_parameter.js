/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_property_in_arrow_function_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {x: 10, y: 20};
        const fn = ({x, y}) => x + y;
        checkEval(fn(obj), "30");
      

;__ce.end(undefined);
