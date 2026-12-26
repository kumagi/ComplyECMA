/*---
description: js_interpreter string_replace_es2018::should_format_phone_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<area>\d{3})(?<prefix>\d{3})(?<line>\d{4})/;
        const result = '5551234567'.replace(regex, '($<area>) $<prefix>-$<line>');
        checkEval(result, "(555) 123-4567");
      

;__ce.end(undefined);
