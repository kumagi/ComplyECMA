/*---
description: js_interpreter es2019_features::should_compare_trim_trimStart_and_trimEnd
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = '  hello  ';
          const full = str.trim();
          const start = str.trimStart();
          const end = str.trimEnd();
          checkEval(full + '|' + start + '|' + end, "hello|hello  |  hello");
        

;__ce.end(undefined);
