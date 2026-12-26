/*---
description: js_interpreter object_destructuring_shorthand::should_handle_mixed_shorthand_and_regular_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {a: 1, b: 2, c: 3};
        const fn = ({a, b: renamed, c}) => a + renamed + c;
        checkEval(fn(obj), "6");
      

;__ce.end(undefined);
