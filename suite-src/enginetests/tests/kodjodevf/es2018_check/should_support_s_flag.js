/*---
description: js_interpreter es2018_check::should_support_s_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /./s;
          checkEval(regex.test('\n'), "true");
        

;__ce.end(undefined);
