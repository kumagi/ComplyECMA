/*---
description: js_interpreter date_object::Date_prototype_toGMTString_formats_as_GMT
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval(new Date('2023-01-01T00:00:00.000Z').toGMTString(), "Sun, 01 Jan 2023 00:00:00 GMT");
      

;__ce.end(undefined);
