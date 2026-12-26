/*---
description: js_interpreter string_complete::string_chaining_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var text = "  Hello, World!  ";
        var processed = text
          .trim()
          .toLowerCase()
          .replace("world", "javascript")
          .toUpperCase();
        
        console.log("Result:", processed);
        checkEval(processed, "HELLO, JAVASCRIPT!");
      

;__ce.end(undefined);
