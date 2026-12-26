/*---
description: js_interpreter string_replace_es2018::should_handle_named_groups_with_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<group1>\d+)-(?<group2>\d+)/;
        const result = '123-456'.replace(regex, '$<group2>:$<group1>');
        checkEval(result, "456:123");
      

;__ce.end(undefined);
