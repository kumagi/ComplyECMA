/*---
description: js_interpreter destructuring_complete::should_read_numeric_property_keys_from_array_sources
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let value;
        ({ 1: value } = [1, 2, 3]);
        checkEval(value, "2");
      

;__ce.end(undefined);
