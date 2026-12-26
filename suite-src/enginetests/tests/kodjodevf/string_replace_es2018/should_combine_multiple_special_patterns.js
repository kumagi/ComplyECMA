/*---
description: js_interpreter string_replace_es2018::should_combine_multiple_special_patterns
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/;
        const result = 'abc123def'.replace(regex, '$`-$&-$' + "'" + '');
        checkEval(result, "abcabc-123-defdef");
      

;__ce.end(undefined);
