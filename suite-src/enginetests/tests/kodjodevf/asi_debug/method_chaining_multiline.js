/*---
description: js_interpreter asi_debug::method_chaining_multiline
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "hello"
        var result = str
          .toUpperCase()
        checkEval(result, "HELLO");
      

;__ce.end(undefined);
