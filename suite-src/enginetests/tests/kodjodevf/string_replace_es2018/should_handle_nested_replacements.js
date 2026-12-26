/*---
description: js_interpreter string_replace_es2018::should_handle_nested_replacements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex1 = /(?<inner>\d+)/g;
        const regex2 = /\[(\d+)\]/g;
        let result = 'Values: 10, 20, 30'.replace(regex1, '[$<inner>]');
        result = result.replace(regex2, '($1)');
        checkEval(result, "Values: (10), (20), (30)");
      

;__ce.end(undefined);
