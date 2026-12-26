/*---
description: js_interpreter object_destructuring_shorthand::should_handle_nested_shorthand
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {outer: {inner: 42}};
        const {outer: {inner}} = obj;
        checkEval(inner, "42");
      

;__ce.end(undefined);
