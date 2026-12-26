/*---
description: js_interpreter string_replace_es2018::should_parse_CSV_with_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<name>[^,]+),(?<age>\d+),(?<city>[^,]+)/;
        const result = 'John,30,NYC'.replace(regex, 'Name: $<name>, Age: $<age>, City: $<city>');
        checkEval(result, "Name: John, Age: 30, City: NYC");
      

;__ce.end(undefined);
