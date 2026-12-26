/*---
description: js_interpreter string_methods::string_substring_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World";
        checkEval(str.substring(0, 5), "Hello");
      

;__ce.end(undefined);
