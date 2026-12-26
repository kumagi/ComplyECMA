/*---
description: js_interpreter string_complete::string_includes_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World";
        var hasHello = str.includes("Hello");
        var hasXyz = str.includes("xyz");
        console.log("Has Hello:", hasHello, "Has xyz:", hasXyz);
        checkEval(hasHello, "true");
      

;__ce.end(undefined);
