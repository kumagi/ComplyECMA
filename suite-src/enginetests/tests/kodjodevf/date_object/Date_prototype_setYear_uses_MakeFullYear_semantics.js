/*---
description: js_interpreter date_object::Date_prototype_setYear_uses_MakeFullYear_semantics
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const d = new Date(0);
        const timestamp = d.setYear(1);
        checkEval(d.getYear() === 1 && timestamp === d.getTime(), "true");
      

;__ce.end(undefined);
