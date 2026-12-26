/*---
description: js_interpreter es2018_features::should_not_match_newlines_without_s_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /foo.bar/;
          checkEval(regex.test('foo\nbar'), "false");
        

;__ce.end(undefined);
