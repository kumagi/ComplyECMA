/*---
description: js_interpreter es2018_check::should_support_positive_lookbehind
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)\d+/;
          const match = regex.exec('$100');
          checkEval(match ? match[0] : null, "100");
        

;__ce.end(undefined);
