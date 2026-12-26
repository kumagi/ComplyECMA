/*---
description: js_interpreter string_replace_es2018::should_replace_with_two_digit_group_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)/;
        const result = '12345678901'.replace(regex, '$11-$10-$9-$1');
        checkEval(result, "1-0-9-1");
      

;__ce.end(undefined);
