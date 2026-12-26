/*---
description: js_interpreter es2018_features::should_expose_dotAll_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /test/s;
          checkEval(regex.dotAll, "true");
        

;__ce.end(undefined);
