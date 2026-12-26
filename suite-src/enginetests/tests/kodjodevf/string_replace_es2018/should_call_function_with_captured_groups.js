/*---
description: js_interpreter string_replace_es2018::should_call_function_with_captured_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(\w+)@(\w+)\.(\w+)/;
        const result = 'user@example.com'.replace(regex, function(match, p1, p2, p3, offset, string) {
          return p1 + ' AT ' + p2 + ' DOT ' + p3;
        });
        checkEval(result, "user AT example DOT com");
      

;__ce.end(undefined);
