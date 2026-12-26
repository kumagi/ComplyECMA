/*---
description: js_interpreter string_pad::padStart_with_long_padding_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'test';
        checkEval(str.padStart(10, '0123456789'), "012345test");
      

;__ce.end(undefined);
