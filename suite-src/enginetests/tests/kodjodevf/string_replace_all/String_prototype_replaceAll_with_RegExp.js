/*---
description: js_interpreter string_replace_all::String_prototype_replaceAll_with_RegExp
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = 'test123test456';
        checkEval(str.replaceAll(/\d+/g, 'NUM'), "testNUMtestNUM");
      

;__ce.end(undefined);
