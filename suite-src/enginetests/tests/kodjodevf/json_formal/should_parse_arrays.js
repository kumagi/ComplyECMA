/*---
description: js_interpreter json_formal::should_parse_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.parse("[1, 2, 3]")
;
checkEval(JSON.parse("[1, 2, 3]").length, "3");
          var arr = JSON.parse("[1, 2, 3]");
          checkEval(arr[0], "1");
        

;__ce.end(undefined);
