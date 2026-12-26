/*---
description: js_interpreter string_replace_es2018::should_handle_string_search_with_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let callCount = 0;
        const result = 'hello world hello'.replace('hello', function(match, offset, string) {
          callCount++;
          return 'HI';
        });
        checkEval(result + ' calls=' + callCount, "HI world hello calls=1");
      

;__ce.end(undefined);
