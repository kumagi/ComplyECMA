/*---
description: js_interpreter string_replace_es2018::should_replace_with_1_2_syntax
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(\w+)@(\w+)\.(\w+)/;
        const result = 'user@example.com'.replace(regex, '$1 at $2 dot $3');
        checkEval(result, "user at example dot com");
      

;__ce.end(undefined);
