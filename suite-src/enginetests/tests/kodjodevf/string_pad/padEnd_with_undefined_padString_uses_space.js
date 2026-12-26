/*---
description: js_interpreter string_pad::padEnd_with_undefined_padString_uses_space
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'abc';
        checkEval(str.padEnd(5, undefined), "abc  ");
      

;__ce.end(undefined);
