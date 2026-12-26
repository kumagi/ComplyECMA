/*---
description: js_interpreter string_replace_es2018::should_replace_with_name_syntax
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
        const result = '2023-10-15'.replace(regex, '$<day>/$<month>/$<year>');
        checkEval(result, "15/10/2023");
      

;__ce.end(undefined);
