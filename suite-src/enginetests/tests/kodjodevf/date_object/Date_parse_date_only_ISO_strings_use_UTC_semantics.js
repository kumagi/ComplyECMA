/*---
description: js_interpreter date_object::Date_parse_date_only_ISO_strings_use_UTC_semantics
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval(Date.parse("2023-01-01") === Date.UTC(2023, 0, 1), "true");
      

;__ce.end(undefined);
