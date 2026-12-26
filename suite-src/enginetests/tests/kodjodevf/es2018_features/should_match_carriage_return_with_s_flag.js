/*---
description: js_interpreter es2018_features::should_match_carriage_return_with_s_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /a.b/s;
          checkEval(regex.test('a\rb'), "true");
        

;__ce.end(undefined);
