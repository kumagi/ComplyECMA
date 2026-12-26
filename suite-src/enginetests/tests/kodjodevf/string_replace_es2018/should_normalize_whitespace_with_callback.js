/*---
description: js_interpreter string_replace_es2018::should_normalize_whitespace_with_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\s+/g;
        const result = 'Hello    world  \n  from   JS'.replace(regex, function(match) {
          return ' ';
        });
        checkEval(result, "Hello world from JS");
      

;__ce.end(undefined);
