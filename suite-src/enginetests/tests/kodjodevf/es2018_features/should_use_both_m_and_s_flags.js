/*---
description: js_interpreter es2018_features::should_use_both_m_and_s_flags
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /^foo.bar$/ms;
          checkEval(regex.test('foo\nbar'), "true");
        

;__ce.end(undefined);
