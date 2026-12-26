/*---
description: js_interpreter string_replace_es2018::should_transform_with_function_using_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /(?<value>\d+)(?<unit>px|em|rem)/g;
        const result = 'font-size: 16px; margin: 2em; padding: 1rem'.replace(regex, function(match, p1, p2, offset, string, groups) {
          const num = parseInt(groups.value);
          return (num * 2) + groups.unit;
        });
        checkEval(result, "font-size: 32px; margin: 4em; padding: 2rem");
      

;__ce.end(undefined);
