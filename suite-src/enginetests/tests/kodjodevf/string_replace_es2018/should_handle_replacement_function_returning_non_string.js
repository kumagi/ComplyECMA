/*---
description: js_interpreter string_replace_es2018::should_handle_replacement_function_returning_non_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /\d+/;
        const result = 'Value: 42'.replace(regex, function(match) {
          return 99;
        });
        checkEval(result, "Value: 99");
      

;__ce.end(undefined);
