/*---
description: js_interpreter string_replace_es2018::should_replace_with_after_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/;
        const result = 'abc123def'.replace(regex, "[$']");
        checkEval(result, "abc[def]def");
      

;__ce.end(undefined);
