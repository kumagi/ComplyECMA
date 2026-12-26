/*---
description: js_interpreter string_replace_es2018::should_capitalize_with_callback_and_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /(?<word>\b\w+\b)/g;
        const result = 'hello world from javascript'.replace(regex, function(match, p1, offset, string, groups) {
          const word = groups.word;
          return word.charAt(0).toUpperCase() + word.slice(1);
        });
        checkEval(result, "Hello World From Javascript");
      

;__ce.end(undefined);
