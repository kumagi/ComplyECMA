/*---
description: js_interpreter string_replace_all::String_prototype_replaceAll_with_no_matches
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = 'hello world';
        checkEval(str.replaceAll('xyz', 'abc'), "hello world");
      

;__ce.end(undefined);
