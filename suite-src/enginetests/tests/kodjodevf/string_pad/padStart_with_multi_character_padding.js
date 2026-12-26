/*---
description: js_interpreter string_pad::padStart_with_multi_character_padding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'abc';
        checkEval(str.padStart(10, 'foo'), "foofoofabc");
      

;__ce.end(undefined);
