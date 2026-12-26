/*---
description: js_interpreter string_replace_es2018::should_convert_date_formats
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/g;
        const result = 'Dates: 2023-10-15 and 2024-01-20'.replace(regex, '$<month>/$<day>/$<year>');
        checkEval(result, "Dates: 10/15/2023 and 01/20/2024");
      

;__ce.end(undefined);
