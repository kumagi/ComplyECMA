/*---
description: js_interpreter es2018_features::should_include_s_in_flags_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /test/gis;
          checkEval(regex.flags.includes('s'), "true");
        

;__ce.end(undefined);
