/*---
description: js_interpreter string_pad::padEnd_with_custom_padding_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = '5';
        checkEval(str.padEnd(3, '0'), "500");
      

;__ce.end(undefined);
