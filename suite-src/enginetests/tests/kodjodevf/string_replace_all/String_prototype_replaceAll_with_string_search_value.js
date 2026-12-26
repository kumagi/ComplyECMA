/*---
description: js_interpreter string_replace_all::String_prototype_replaceAll_with_string_search_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = 'hello world hello';
        checkEval(str.replaceAll('hello', 'hi'), "hi world hi");
      

;__ce.end(undefined);
