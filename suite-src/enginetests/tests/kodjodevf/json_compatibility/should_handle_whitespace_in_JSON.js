/*---
description: js_interpreter json_compatibility::should_handle_whitespace_in_JSON
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          JSON.parse('  { "name" : "John" }  ');
;
          checkEval(JSON.parse('  { "name" : "John" }  ').name, "John");
        

;__ce.end(undefined);
