/*---
description: js_interpreter string_complete::string_trim_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "   Hello World   ";
        var trimmed = str.trim();
        console.log("Original length:", str.length, "Trimmed length:", trimmed.length);
        checkEval(trimmed, "Hello World");
      

;__ce.end(undefined);
