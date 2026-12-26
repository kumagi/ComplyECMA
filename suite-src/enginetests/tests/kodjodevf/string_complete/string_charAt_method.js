/*---
description: js_interpreter string_complete::string_charAt_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "JavaScript";
        checkEval(str.charAt(0) + str.charAt(4) + str.charAt(100), "JS");
      

;__ce.end(undefined);
