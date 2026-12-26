/*---
description: js_interpreter string_chain_debug::complex_multiline_chaining
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var text = "  Hello, World!  "
        var processed = text
          .trim()
          .toLowerCase()
        
        console.log("Result:", processed)
        checkEval(processed, "hello, world!");
      

;__ce.end(undefined);
