/*---
description: js_interpreter es2019_features::should_stringify_normal_characters_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {text: 'hello'};
        checkEval(JSON.stringify(obj), "{\"text\":\"hello\"}");
      

;__ce.end(undefined);
