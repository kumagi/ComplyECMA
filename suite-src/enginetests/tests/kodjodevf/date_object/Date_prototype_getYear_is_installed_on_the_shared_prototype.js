/*---
description: js_interpreter date_object::Date_prototype_getYear_is_installed_on_the_shared_prototype
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval(typeof Date.prototype.getYear === 'function' &&
        new Date(2001, 0, 1).getYear() === 101, "true");
      

;__ce.end(undefined);
