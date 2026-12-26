/*---
description: js_interpreter es2018_features::should_match_line_separator_with_s_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /x.y/s;
          checkEval(regex.test('x\ny'), "true");
        

;__ce.end(undefined);
