/*---
description: js_interpreter json_compatibility::should_handle_arrays_with_gaps
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = [1, , 3];
          checkEval(JSON.stringify(arr), "[1,null,3]");
        

;__ce.end(undefined);
