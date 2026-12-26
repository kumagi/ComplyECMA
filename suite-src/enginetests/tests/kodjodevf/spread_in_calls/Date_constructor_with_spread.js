/*---
description: js_interpreter spread_in_calls::Date_constructor_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const dateArgs = [2024, 0, 15]; // Jan 15, 2024
        const date = new Date(...dateArgs);
        checkEval(date.getFullYear(), "2024");
      

;__ce.end(undefined);
