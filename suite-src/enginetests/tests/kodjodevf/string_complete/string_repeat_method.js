/*---
description: js_interpreter string_complete::string_repeat_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Ha";
        checkEval(str.repeat(3), "HaHaHa");
      

;__ce.end(undefined);
