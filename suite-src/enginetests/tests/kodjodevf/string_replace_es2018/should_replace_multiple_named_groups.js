/*---
description: js_interpreter string_replace_es2018::should_replace_multiple_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<firstName>\w+) (?<lastName>\w+)/;
        const result = 'John Doe'.replace(regex, '$<lastName>, $<firstName>');
        checkEval(result, "Doe, John");
      

;__ce.end(undefined);
