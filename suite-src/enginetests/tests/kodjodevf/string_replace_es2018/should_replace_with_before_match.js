/*---
description: js_interpreter string_replace_es2018::should_replace_with_before_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/;
        const result = 'abc123def'.replace(regex, '[$`]');
        checkEval(result, "abc[abc]def");
      

;__ce.end(undefined);
