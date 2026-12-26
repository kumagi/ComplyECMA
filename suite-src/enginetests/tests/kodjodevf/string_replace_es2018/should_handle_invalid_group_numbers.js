/*---
description: js_interpreter string_replace_es2018::should_handle_invalid_group_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(\w+)/;
        const result = 'test'.replace(regex, '$1 $2 $99');
        checkEval(result, "test $2 $99");
      

;__ce.end(undefined);
