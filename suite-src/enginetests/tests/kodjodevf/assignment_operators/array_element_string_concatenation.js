/*---
description: js_interpreter assignment_operators::array_element_string_concatenation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = ["Hello", "World"];
          arr[0] += "!";
          checkEval(arr[0], "Hello!");
        

;__ce.end(undefined);
