/*---
description: js_interpreter string_complete::string_replace_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World Hello";
        checkEval(str.replace("Hello", "Hi"), "Hi World Hello");
      

;__ce.end(undefined);
