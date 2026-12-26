/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_with_computed_property_names
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const key = 'value';
        const obj = {[key]: 42, other: 10};
        const {other} = obj;
        checkEval(other, "10");
      

;__ce.end(undefined);
