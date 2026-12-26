/*---
description: js_interpreter string_replace_es2018::should_handle_named_groups_with_underscores
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<first_name>\w+) (?<last_name>\w+)/;
        const result = 'Jane Smith'.replace(regex, '$<last_name>, $<first_name>');
        checkEval(result, "Smith, Jane");
      

;__ce.end(undefined);
