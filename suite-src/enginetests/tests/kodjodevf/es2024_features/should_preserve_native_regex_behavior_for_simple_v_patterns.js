/*---
description: js_interpreter es2024_features::should_preserve_native_regex_behavior_for_simple_v_patterns
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const re = /o./gv;
        const str = 'foo boo zoo';
        const result = str.replace(re, 'X');
        checkEval(result, "fX bX zX");
      

;__ce.end(undefined);
