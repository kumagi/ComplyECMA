/*---
description: js_interpreter string_replace_es2018::should_preserve_non_matching_named_group_syntax
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/;
        const result = '123'.replace(regex, '$<nonexistent>');
        checkEval(result, "$<nonexistent>");
      

;__ce.end(undefined);
