/*---
description: js_interpreter string_pad::padEnd_when_string_is_already_long_enough
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'abc';
        checkEval(str.padEnd(2), "abc");
      

;__ce.end(undefined);
