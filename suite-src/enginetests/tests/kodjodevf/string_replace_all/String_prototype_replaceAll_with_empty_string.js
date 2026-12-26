/*---
description: js_interpreter string_replace_all::String_prototype_replaceAll_with_empty_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = 'abc';
        checkEval(str.replaceAll('', '-'), "-a-b-c-");
      

;__ce.end(undefined);
