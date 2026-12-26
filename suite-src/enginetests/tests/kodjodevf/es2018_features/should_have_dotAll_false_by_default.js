/*---
description: js_interpreter es2018_features::should_have_dotAll_false_by_default
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /test/;
          checkEval(regex.dotAll, "false");
        

;__ce.end(undefined);
