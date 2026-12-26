/*---
description: js_interpreter date_object::Date_arithmetic
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var d1 = new Date(2023, 0, 1);
        var d2 = new Date(2023, 0, 2);
        checkEval(d2.getTime() - d1.getTime(), "86400000");
      

;__ce.end(undefined);
