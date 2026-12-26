/*---
description: js_interpreter string_pad::padEnd_with_long_padding_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'test';
        checkEval(str.padEnd(10, '0123456789'), "test012345");
      

;__ce.end(undefined);
