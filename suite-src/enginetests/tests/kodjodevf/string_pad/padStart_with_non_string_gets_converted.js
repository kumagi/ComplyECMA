/*---
description: js_interpreter string_pad::padStart_with_non_string_gets_converted
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = '5';
        checkEval(str.padStart(3, 0), "005");
      

;__ce.end(undefined);
