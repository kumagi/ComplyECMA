/*---
description: js_interpreter string_replace_es2018::should_handle_undefined_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<num>\d+)|(?<word>[a-z]+)/;
        const result1 = '123'.replace(regex, 'num=$<num> word=$<word>');
        const result2 = 'abc'.replace(regex, 'num=$<num> word=$<word>');
        checkEval(result1 + ' | ' + result2, "num=123 word= | num= word=abc");
      

;__ce.end(undefined);
