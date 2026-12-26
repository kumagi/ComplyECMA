/*---
description: js_interpreter string_pad::padEnd_with_multi_character_padding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'abc';
        checkEval(str.padEnd(10, 'foo'), "abcfoofoof");
      

;__ce.end(undefined);
