/*---
description: js_interpreter string_pad::padStart_and_padEnd_chained
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = 'abc';
        checkEval(str.padStart(6, '-').padEnd(10, '-'), "---abc----");
      

;__ce.end(undefined);
