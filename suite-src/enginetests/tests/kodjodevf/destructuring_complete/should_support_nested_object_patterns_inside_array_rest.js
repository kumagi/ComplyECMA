/*---
description: js_interpreter destructuring_complete::should_support_nested_object_patterns_inside_array_rest
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let value;
        [...{ 1: value }] = [1, 2, 3];
        checkEval(value, "2");
      

;__ce.end(undefined);
