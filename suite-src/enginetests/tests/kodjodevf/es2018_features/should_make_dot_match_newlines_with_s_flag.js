/*---
description: js_interpreter es2018_features::should_make_dot_match_newlines_with_s_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /foo.bar/s;
          checkEval(regex.test('foo\nbar'), "true");
        

;__ce.end(undefined);
